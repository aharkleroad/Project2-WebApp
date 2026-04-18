const models = require('../models');
const MapPoint = models.MapPoint;

const mapPage = (req, res) => {
    return res.render('app');
};

module.exports = {
    mapPage,
}