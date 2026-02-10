const express = require("express");
const router = express.Router();

const {fibonacci, primeFilter, lcmArray, hcfArray} = require("../Utils/math");
const {askAI} = require("../Utils/ai");

router.get("/health", (req, res) => {
    res.status(200).json({
        is_success: true,
        official_email: process.env.OFFICIAL_EMAIL
    });
});

router.post("/bfhl", async(req,res) => {
    const keys = Object.keys(req.body);

    if(keys.length!=1){
        return res.status(400).json({
            is_success: false,
            official_email: process.env.OFFICIAL_EMAIL,
            error: "Exactly one key required"
        });
    }

    const key = keys[0];
    const value = req.body[key];

    try{
        let data;

        switch (key){
            case "fibonacci":
                if(!Number.isInteger(value) || value<0) throw "Invalid fibonacci input";
                data = fibonacci(value);
                break;

            case "prime":
                if(!Array.isArray(value)) throw "invalid prime input";
                data = primeFilter(value);
                break;

            case "lcm":
                if(!Array.isArray(value)) throw "invalid lcm input";
                data = lcmArray(value);
                break;

            case "hcf":
                if(!Array.isArray(value)) throw "invalid hcf input";
                data = hcfArray(value);
                break;

            case "AI":
                if(typeof value != "string") throw "Invalid AI input";
                data = await askAI(value);
                break;
            
            default:
                throw "invalid key";
        }

        res.status(200).json({
            is_success: true,
            official_email: process.env.OFFICIAL_EMAIL,
            data
        });
    }
    catch(err){
        res.status(400).json({
            is_success: false,
            official_email: process.env.OFFICIAL_EMAIL,
            error: err?.message || String(err)
        });
    }
});

module.exports = router;