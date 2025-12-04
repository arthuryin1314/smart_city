const mockjs = require('mockjs');

const fly_end = require('./GIS_DATA/fly_end.json')
const fly_path = require('./GIS_DATA/fly_path.json')
const Wuhan_bridge = require('./GIS_DATA/Wuhan_bridge.json')
const Wuhan_Buildings = require('./GIS_DATA/Wuhan_Buildings.json')
const Wuhan_events = require('./GIS_DATA/Wuhan_events.json')
const Wuhan_roads = require('./GIS_DATA/Wuhan_roads.json')

module.exports = ()=>{
    return mockjs.mock({
        fly_end,
        fly_path,
        Wuhan_bridge,
        Wuhan_Buildings,
        Wuhan_events,
        Wuhan_roads
    })
}