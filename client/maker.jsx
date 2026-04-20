const helper = require('./helper.js');
const React = require('react');
const { useState, useEffect } = React;
const { createRoot } = require('react-dom/client');

import mapboxgl from '!mapbox-gl';

let mapPos;
let longAndLat;
let mapPosClick;
let longAndLatClick;

// gets all necessary form data to create a map point/marker
const handlePointCreation = (e, onPointAdded) => {
    e.preventDefault();
    helper.hideError();

    const name = e.target.querySelector('#markerName').value;
    console.log(name);
    const type = e.target.querySelector('#markerType').value;
    // Source - https://stackoverflow.com/a/31113246
    // Posted by PhilT
    // Retrieved 2026-04-18, License - CC BY-SA 3.0
    const tags = document.querySelectorAll('[name=tags]:checked');
    const description = e.target.querySelector('#markerDesc').value;
    const location = longAndLat;
    const privacy = "public";
    let start = e.target.querySelector('#markerStart').value;
    let end = e.target.querySelector('#markerEnd').value;

    if (!name || !type) {
        helper.handleError('Marker name and type are required');
        return false;
    }

    if (!start) {
        start = Date.now();
    }
    if (!end) {
        end = new Date();
        const twoWeeksInMS = 2 * 7 * 24 * 60 * 60 * 1000;
        end.setTime(start.valueOf() + twoWeeksInMS);
    }

    console.log('about to send post');
    helper.sendPost(e.target.action, { name, type, tags, description, location, start, end, privacy }, onPointAdded);
    console.log('sent post');
    return false;
};

// contains the form that creates map markers
const MapPointForm = (props) => {
    return (
        <form id="mapPointForm" name="mapPointForm" className="mapPointForm"
            action="/maps" method="POST" onSubmit={(e) => handlePointCreation(e, props.triggerReload)}>

            <label htmlFor="name">Name: </label>
            <input id="markerName" type="text" name="name" placeholder="Marker Name" required />

            <label htmlFor="type">Marker Type: </label>
            <select id="markerType" name="type" required>
                <option value="class">Class</option>
                <option value="club">Club Meeting</option>
                <option value="academic">Academic Event</option>
                <option value="sports">Sports Event</option>
                <option value="career">Career Event</option>
                <option value="social">Social Event</option>
                <option value="food">Food</option>
                <option value="shopping">Shopping</option>
                <option value="transport">Transportation</option>
                <option value="closure">Closure</option>
                <option value="hazard">Hazard</option>
                <option value="other">Other</option>
            </select>

            <fieldset>
                <legend>Marker Tags: </legend>

                <label for="access">Accessibility</label>
                <input id="access" type="checkbox" name="tags" />

                <label for="club">Club-Affiliated</label>
                <input id="club" type="checkbox" name="tags" />

                <label for="greek">Greek Life</label>
                <input id="greek" type="checkbox" name="tags" />

                <label for="lgbt">LGBTQ+</label>
                <input id="lgbt" type="checkbox" name="tags" />

                <label for="disability">Disability</label>
                <input id="disability" type="checkbox" name="tags" />

                <label for="social">Social Cause</label>
                <input id="social" type="checkbox" name="tags" />

                <label for="political">Political</label>
                <input id="political" type="checkbox" name="tags" />

                <label for="environmental">Environmental</label>
                <input id="environmental" type="checkbox" name="tags" />

                <label for="stuff">Free Stuff</label>
                <input id="stuff" type="checkbox" name="tags" />

                <label for="fundraiser">Fundraiser</label>
                <input id="fundraiser" type="checkbox" name="tags" />

                <label for="showcase">Showcase</label>
                <input id="showcase" type="checkbox" name="tags" />

                <label for="conference">Conference</label>
                <input id="conference" type="checkbox" name="tags" />

                <label for="ntid">NTID</label>
                <input id="ntid" type="checkbox" name="tags" />

                <label for="cad">College of Art and Design (CAD)</label>
                <input id="cad" type="checkbox" name="tags" />

                <label for="business">College of Business</label>
                <input id="business" type="checkbox" name="tags" />

                <label for="gccis">College of Computing (GCCIS)</label>
                <input id="gccis" type="checkbox" name="tags" />

                <label for="engineer">Kate Gleason College of Engineering</label>
                <input id="engineer" type="checkbox" name="tags" />

                <label for="cet">College of Engineering Tech (CET)</label>
                <input id="cet" type="checkbox" name="tags" />

                <label for="health">College of Health Sciences</label>
                <input id="health" type="checkbox" name="tags" />

                <label for="lib">College of Liberal Arts</label>
                <input id="lib" type="checkbox" name="tags" />

                <label for="sci">College of Science</label>
                <input id="sci" type="checkbox" name="tags" />

                <label for="sustain">Institute for Sustainability</label>
                <input id="sustain" type="checkbox" name="tags" />
            </fieldset>

            <label htmlFor="description">Description: </label>
            <input id="markerDesc" type="text" name="desc" />

            <label htmlFor="start">Start Date: </label>
            <input id="markerStart" type="datetime-local" name="start" />

            <label htmlFor="end">End Date: </label>
            <input id="markerEnd" type="datetime-local" name="end" />

            <input className="makeMapPoint" type="submit" value="Create Map Marker" />
        </form>
    );
};

// displays a user's current groups
const GroupList = (props) => {
    const [groups, setGroups] = useState(props.groups);

    // review useEffect
    useEffect(() => {
        const loadGroupsFromServer = async () => {
            const response = await fetch('/getGroups');
            const data = await response.json();
            setGroups(data.groups);
        };

        loadGroupsFromServer();
    }, [props.reloadGroups]);

    const groupSelect = groups.map(group => {
        return (
            <div key={group.id} className="group">
                <h3 className="groupName">{group.name}</h3>
            </div>
        );
    });

    return (
        <div>
            <div className="mapTitle">Groups:</div>
            <div className="groupsList">{groupSelect}</div>
            <div id="addGroup">Create Group +</div>
        </div>
    );
};

// adds the map list to the page
const App = () => {
    const [reloadMarkers, setReloadMarkers] = useState(false);

    return (
        <>
            <section id="mapControls">
                <div className="mapTitle">Public</div>
                <div className="mapTitle">Private</div>
                <GroupList groups={[]} reloadGroups={false} />
            </section>
        </>
    );
};

const init = () => {
    const rootGroups = createRoot(document.getElementById('app'));
    const rootMapForm = createRoot(document.getElementById('mapForm'));

    mapboxgl.accessToken = {MAPBOX_TOKEN};
    const map = new mapboxgl.Map({
        container: 'map', // container id
        // Choose from Mapbox's core styles, or make your own style with Mapbox Studio
        style: 'mapbox://styles/mapbox/standard',
        center: [-77.674949, 43.084412], // starting position
        zoom: 14 // starting zoom
    });

    map.on('mousemove', (e) => {
        mapPos = (e.point);
        longAndLat = (e.lngLat.wrap());
    });

    map.on('click', () => {
        document.getElementById('mapForm').classList.remove('hidden');
        mapPosClick = mapPos;
        longAndLatClick = longAndLat;
    })

    rootGroups.render(<App />);
    rootMapForm.render(<MapPointForm triggerReload={(response) => {
        document.getElementById('mapForm').classList.add('hidden');
        console.log(response.location.lng);
        new mapboxgl.Marker().setLngLat([response.location.lng, response.location.lat])
            .setPopup(new mapboxgl.Popup().setHTML(`<h4>${response.name}</h4>`))
            .addTo(map);
        // setReloadMarkers(!reloadMarkers);
    }} />);
}

window.onload = init;