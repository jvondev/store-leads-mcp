#!/usr/bin/env node
import { startStdioMcpServer } from "./lib/stdio-server.js";
startStdioMcpServer("leads", "store-leads-mcp");
