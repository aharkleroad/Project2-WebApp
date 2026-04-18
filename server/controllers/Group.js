const models = require('../models');
const Group = models.Group;

const getGroups = async (req, res) => {
    try {
        const query = {owner: req.session.account._id};
        const docs = await Group.find(query).select('name').lean().exec();
        return res.json({groups: docs});
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({error: 'Error retrieving domos!'});
    }
}

module.exports = {
    getGroups,
    
}