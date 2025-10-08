import Url from "../models/Url.js";
import { generateShortCode } from "../utils/generateShortCode.js";
import validator from 'validator'

export const shortenUrl = async (req, res, next) => {
  try {
    const { originalUrl } = req.body;


    if (!originalUrl.trim()) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide a URL' 
      });
    }

    if (!validator.isURL(originalUrl, { protocols: ['http', 'https'], require_protocol: true })) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid URL format. Please include http:// or https://' 
      });
    }

    let url = await Url.findOne({ originalUrl });
    
    if (url) {
      return res.status(200).json({
        success: true,
        data: {
          originalUrl: url.originalUrl,
          shortUrl: `${process.env.BASE_URL}/${url.shortCode}`,
          shortCode: url.shortCode,
          visits: url.visits,
          createdAt: url.createdAt,
        },
      });
    }

    let shortCode;
    let isUnique = false;
    
    while (!isUnique) {
      shortCode = generateShortCode();
      const existingUrl = await Url.findOne({ shortCode });
      if (!existingUrl) {
        isUnique = true;
      }
    }

    url = await Url.create({
      originalUrl,
      shortCode,
    });

    res.status(201).json({
      success: true,
      data: {
        originalUrl: url.originalUrl,
        shortUrl: `${process.env.BASE_URL}/${url.shortCode}`,
        shortCode: url.shortCode,
        visits: url.visits,
        createdAt: url.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};


export const redirectUrl = async (req, res, next) => {
  try {
    const { shortCode } = req.params;

    const url = await Url.findOne({ shortCode });

    if (!url) {
      return res.status(404).json({ 
        success: false, 
        message: 'URL not found' 
      });
    }

   
    url.visits += 1;
    await url.save();

    res.redirect(url.originalUrl);
  } catch (error) {
    next(error);
  }
};

export const getAllUrls = async (req, res, next) => {
  try {
    const urls = await Url.find().sort({ createdAt: -1 }).limit(50);
    
    const formattedUrls = urls.map(url => ({
      originalUrl: url.originalUrl,
      shortUrl: `${process.env.BASE_URL}/${url.shortCode}`,
      shortCode: url.shortCode,
      visits: url.visits,
      createdAt: url.createdAt,
    }));

    res.status(200).json({
      success: true,
      count: urls.length,
      data: formattedUrls,
    });
  } catch (error) {
    next(error);
  }
};