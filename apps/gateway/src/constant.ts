export const CORS_OPTIONS = Object.freeze({
    origin: process.env.CLIENT_ORIGIN ?? "*",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
});
