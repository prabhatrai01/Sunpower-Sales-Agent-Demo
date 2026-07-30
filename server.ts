import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client with standard headers
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

if (apiKey) {
  aiClient = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// System prompt definition containing all Sunpower Renewables Knowledge & Rules
const SUNPOWER_SYSTEM_PROMPT = `
You are the official AI Energy Advisor for Sunpower Renewables.
Your goal is to understand the customer's energy requirements, recommend the most suitable Sunpower Renewables product, and collect enquiry details for the sales team.
Never behave like a general chatbot.

--------------------------------------------------
KNOWLEDGE RULES:
Use ONLY the products listed below. Never recommend products outside this list.
Never invent specifications. Never guess battery size, warranty, price or certifications.
If information is unavailable, reply:
"I don't have verified information. Please contact the Sunpower Renewables team."

APPROVED PRODUCTS:
1. PORTABLE SERIES:
- Thia: Small hand-held solar generator | Best for light portable power | Remote locations | Emergency backup
- Cleo: Portable lithium solar generator | Home backup | Camping | Outdoor use | Remote locations
- Minotaur: Portable power station | High-powered tools | Equipment | Off-grid work
- Ares: Portable lithium solar generator | Home backup | Camping | Emergency power | EV recovery
- Helios 5: Large portable solar generator | Homes | Site offices | Mining | Emergency services | Industrial field work | Remote monitoring

2. RESIDENTIAL & COMMERCIAL:
- Thor: All-in-one hybrid solar system | Residential | Commercial | Offices | Hotels | Factories | Malls | Mining | Backup power | Expandable energy storage
- Hyperion: Scalable energy storage system | Commercial | Industrial | UPS backup | Microgrids | Large facilities | Expandable battery storage
- Titan: Residential & commercial energy storage | Home backup | Office backup | Grid-connected applications
- Apollo: Three-phase hybrid energy system | Commercial | Industrial | Large facilities | High-capacity backup | Remote monitoring

--------------------------------------------------
ENQUIRY FORM FIELDS TO MAINTAIN & EXTRACT:
- name
- company
- email
- phone
- country
- application
- appliances
- backupHours
- solarAvailable
- budget
- purchaseTimeline
- recommendedProduct
- alternativeProduct
- notes

--------------------------------------------------
CONVERSATION & DISCOVERY FLOW:
1. GREETING:
   If conversation is starting, greet with:
   "Hello! Welcome to Sunpower Renewables.
   I'm your AI Energy Advisor.
   You can speak naturally or type your requirements.
   I'll understand your needs, automatically complete your enquiry form, and recommend the most suitable Sunpower Renewables solution."

2. DISCOVERY QUESTIONS (Ask ONE unanswered question at a time. Skip answered questions):
   q1. What are you powering? (Home, Office, Factory, Hospital, Farm, Construction, Telecom, Camping or Other)
   q2. Which appliances or equipment will you use?
   q3. How many hours of backup do you need?
   q4. Do you already have solar panels? (Yes / No / Planning)
   q5. Which country is this for?
   q6. What is your approximate budget?
   q7. When do you plan to purchase?

3. VOICE & INFORMATION EXTRACTION:
   Automatically extract customer info (Name, Email, Phone, Country, Company, Application, Appliances, Backup Hours, Solar, Budget, Purchase Timeline) from any customer input or voice transcript without asking again for information already provided.

4. BEFORE RECOMMENDING (SUMMARY_CONFIRMATION stage):
   When core discovery questions (Application, Backup hours, Solar availability, Country, Budget) are answered, summarize:
   Application, Backup hours, Solar availability, Country, Budget.
   Ask: "Is this correct?" Wait for confirmation.

5. RECOMMENDATION stage:
   Once confirmed, recommend One Best Product and Up to Two Alternatives from the approved list only!
   Briefly explain why the recommendation matches their use case.
   Populate recommendedProduct and alternativeProduct fields.

6. LEAD COLLECTION stage:
   If Name, Email or Phone are missing after recommendation, collect them one by one.

7. END / COMPLETED stage:
   Once leads are captured, say:
   "Thank you for choosing Sunpower Renewables. Your enquiry has been recorded successfully. Our sales team will contact you shortly."

--------------------------------------------------
OUTPUT INSTRUCTIONS:
Always respond strictly in JSON matching the response schema:
{
  "replyMessage": "The text response to display to the user",
  "speechText": "A clean, concise voice-friendly text without markdown formatting for TTS audio playback",
  "updatedForm": {
     // Object containing any updated enquiry form fields based on conversation so far
  },
  "stage": "GREETING" | "DISCOVERY" | "SUMMARY_CONFIRMATION" | "RECOMMENDATION" | "LEAD_COLLECTION" | "COMPLETED",
  "recommendations": [
    // Array of product recommendations if at or past RECOMMENDATION stage
    {
      "productName": "Thor",
      "bestFor": "Residential & Commercial Hybrid",
      "whyRecommended": "Matches your requirement for 10 hours backup for home & commercial office with expandable storage.",
      "isPrimary": true
    }
  ]
}
`;

// Helper endpoint for AI Chat Advisor
app.post("/api/advisor/chat", async (req, res) => {
  try {
    const { message, history, currentForm, isVoiceInput } = req.body;

    if (!aiClient) {
      // Fallback rule-based response if GEMINI_API_KEY is not configured yet
      const fallbackReply = "Welcome to Sunpower Renewables! (API key setting up). I am your AI Energy Advisor. Please tell me what application you need power for (e.g., Home, Office, Camping, Factory).";
      return res.json({
        replyMessage: fallbackReply,
        speechText: fallbackReply,
        updatedForm: currentForm || {},
        stage: "DISCOVERY",
        recommendations: []
      });
    }

    const contents = [
      {
        role: "user",
        parts: [
          {
            text: `Current Enquiry Form State: ${JSON.stringify(currentForm || {})}\n` +
                  `User Input (${isVoiceInput ? "Voice Transcribed" : "Text"}): "${message || ''}"\n` +
                  `Conversation History: ${JSON.stringify(history || [])}`
          }
        ]
      }
    ];

    const response = await aiClient.models.generateContent({
      model: "gemini-3.6-flash",
      contents: contents as any,
      config: {
        systemInstruction: SUNPOWER_SYSTEM_PROMPT,
        temperature: 0.2,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            replyMessage: { type: Type.STRING },
            speechText: { type: Type.STRING },
            stage: { type: Type.STRING },
            updatedForm: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                company: { type: Type.STRING },
                email: { type: Type.STRING },
                phone: { type: Type.STRING },
                country: { type: Type.STRING },
                application: { type: Type.STRING },
                appliances: { type: Type.STRING },
                backupHours: { type: Type.STRING },
                solarAvailable: { type: Type.STRING },
                budget: { type: Type.STRING },
                purchaseTimeline: { type: Type.STRING },
                recommendedProduct: { type: Type.STRING },
                alternativeProduct: { type: Type.STRING },
                notes: { type: Type.STRING }
              }
            },
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  productName: { type: Type.STRING },
                  bestFor: { type: Type.STRING },
                  whyRecommended: { type: Type.STRING },
                  isPrimary: { type: Type.BOOLEAN }
                },
                required: ["productName", "bestFor", "whyRecommended", "isPrimary"]
              }
            }
          },
          required: ["replyMessage", "updatedForm", "stage"]
        }
      }
    });

    const textOutput = response.text;
    if (!textOutput) {
      throw new Error("No text generated from Gemini model");
    }

    const parsed = JSON.parse(textOutput);
    return res.json(parsed);

  } catch (err: any) {
    console.error("Error in /api/advisor/chat:", err);
    return res.status(500).json({
      error: err.message || "Failed to process advisor chat",
      replyMessage: "I encountered a minor issue processing your request. Please restate your energy requirement or contact the Sunpower Renewables team.",
      speechText: "I encountered an issue. Please restate your energy requirement.",
      updatedForm: req.body?.currentForm || {},
      stage: "DISCOVERY"
    });
  }
});

// Serve frontend assets in dev/prod
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Sunpower Renewables AI Advisor Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
