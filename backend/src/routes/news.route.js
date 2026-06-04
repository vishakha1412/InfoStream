import express from 'express'
import { getSources, getTopHeadlines, searchArticles, Trending } from '../controllers/newsController.js';

const router=express.Router();

router.get("/headlines", getTopHeadlines);
router.get("/search", searchArticles);
router.get("/sources", getSources);
router.get("/trending", Trending);


export default router;