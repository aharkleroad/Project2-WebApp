const models = require('../models');
const MapPoint = models.MapPoint;

// renders the map page
const mapPage = (req, res) => {
    return res.render('app');
};

// creates a marker schema and saves it to the database
const makeMarker = async (req, res) => {
    console.log('in make marker');
    if (!req.body.name || !req.body.type){
        return res.status(400).json({error: 'Both name and age are required!'});
    }

    const markerData = {
        name: req.body.name,
        description: req.body.description,
        type: req.body.type,
        tags: req.body.tags,
        privacy: req.body.privacy,
        location: req.body.location,
        owner: req.session.account._id,
        startDate: req.body.start,
        endDate: req.body.end,
    }
    console.log(markerData);

    try {
        const newMarker = new MapPoint(markerData);
        await newMarker.save();
        return res.status(201).json({name: newMarker.name, description: newMarker.description,
                                    type: newMarker.type, tags: newMarker.tags, location: newMarker.location, 
                                    start: newMarker.start, end: newMarker.end,
        });
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({error: 'An error occured making the marker'});
    }
};

module.exports = {
    mapPage,
    makeMarker,
}