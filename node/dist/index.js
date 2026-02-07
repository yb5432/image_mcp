import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js";
import express from "express";
import { z } from "zod";
import { getDb, seedDb, getRandomImageByType, getAvailableTypes, addImage } from "./db.js";
const db = getDb();
seedDb(db);
// Create MCP server
const server = new McpServer({
    name: "random-image",
    version: "1.0.0",
});
// Tool: get random image by type
server.tool("get_random_image", "Get a random image URL by type. Returns image URL, description, and metadata.", {
    type: z.string().describe("Image type, e.g. animal, landscape, food, architecture, people"),
}, async ({ type }) => {
    const image = getRandomImageByType(db, type.toLowerCase());
    if (!image) {
        const types = getAvailableTypes(db);
        return {
            content: [
                {
                    type: "text",
                    text: `No images found for type "${type}". Available types: ${types.join(", ")}`,
                },
            ],
        };
    }
    return {
        content: [
            {
                type: "text",
                text: JSON.stringify({
                    id: image.id,
                    type: image.type,
                    url: image.url,
                    description: image.description,
                    user: image.user,
                }, null, 2),
            },
        ],
    };
});
// Tool: list available image types
server.tool("list_image_types", "List all available image types in the database.", {}, async () => {
    const types = getAvailableTypes(db);
    return {
        content: [
            {
                type: "text",
                text: JSON.stringify({ types }, null, 2),
            },
        ],
    };
});
// Tool: add a new image
server.tool("add_image", "Add a new image to the database.", {
    user: z.string().describe("Username of who added the image"),
    type: z.string().describe("Image type category"),
    url: z.string().url().describe("Image URL"),
    description: z.string().optional().describe("Image description"),
}, async ({ user, type, url, description }) => {
    const id = addImage(db, user, type.toLowerCase(), url, description ?? null);
    return {
        content: [
            {
                type: "text",
                text: JSON.stringify({ success: true, id, message: `Image added with id ${id}` }, null, 2),
            },
        ],
    };
});
// Set up Express with SSE transport
const app = express();
const PORT = parseInt(process.env.PORT || "3000", 10);
// Store transports by session
const transports = new Map();
app.get("/sse", async (_req, res) => {
    const transport = new SSEServerTransport("/messages", res);
    transports.set(transport.sessionId, transport);
    console.log(`SSE connection established: ${transport.sessionId}`);
    res.on("close", () => {
        transports.delete(transport.sessionId);
        console.log(`SSE connection closed: ${transport.sessionId}`);
    });
    await server.connect(transport);
});
app.post("/messages", express.json(), async (req, res) => {
    const sessionId = req.query.sessionId;
    const transport = transports.get(sessionId);
    if (!transport) {
        res.status(400).json({ error: "Invalid session ID" });
        return;
    }
    await transport.handlePostMessage(req, res);
});
app.listen(PORT, "0.0.0.0", () => {
    console.log(`MCP Random Image Server (Node.js) running on http://0.0.0.0:${PORT}`);
    console.log(`SSE endpoint: http://0.0.0.0:${PORT}/sse`);
});
