import express from "express";
import helmet from "helmet"
import cors from "cors"
import rateLimit from "express-rate-limit"
import authRoutes from './routes/auth.routes.js';
import projectRoutes from './routes/project.routes.js';
import contactRoutes from './routes/contact.routes.js';
import adminContactRoutes from './routes/admin-contact.routes.js';
import errorHandler from './middleware/error.middleware.js';
import skillsRoutes from "./routes/skills.routes.js"
import experienceRoutes from "./routes/experience.routes.js"
const app = express();

app.use(helmet());


app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:4200',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({limit : '20kb'}));

app.use(rateLimit({
    windowMs : 15 * 60 * 1000,
    limit : 100
}));

app.get('/api/health', (req, res)=>{
    res.json({
        success : true,
        message : "Portfolio api is running..."
    })
})

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/admin/contacts', adminContactRoutes);
app.use('/api/skills', skillsRoutes);
app.use('/api/exp', experienceRoutes);

app.use((req, res)=>{
    res.status(404).json({
        success : false,
        message : "Page not found!"
    });
});
app.use(errorHandler);


export default app;