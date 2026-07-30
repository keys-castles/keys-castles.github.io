import * as THREE from "three";
import { GLTFLoader, Wireframe } from "three/examples/jsm/Addons.js";
import { lightPosition } from "three/src/nodes/TSL.js";
import { color, xor } from "three/tsl";
import { Color } from "three/webgpu";
import { OrbitControls } from "three/examples/jsm/Addons.js";

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild( renderer.domElement );

// html DOM elements
const button = document.getElementById('returnToBottom');
const aboutContent = document.querySelector(".content-about");
const projectsContent = document.querySelector(".content-projects");
const contactContent = document.querySelector(".content-contact");
const msgFirstName = document.getElementById("fname");
const msgLastName = document.getElementById("lname");
const msgEmail = document.getElementById("email");
const msgBody = document.getElementById("msg");

// setup the THREEJS scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const perspectiveVector = new THREE.Vector3();
const loader = new GLTFLoader();
scene.background = new THREE.Color( 0x00000 ); // changes background color


const getRandomDecimal = (min, max) => Math.random() * (max-min) + min;

var light = new THREE.HemisphereLight(0xfffffb, 0x080820, 2);
scene.add(light);

// sun geometry
const geometryS = new THREE.DodecahedronGeometry(0.4);
const edges = new THREE.EdgesGeometry(geometryS, 1);
const materialL = new THREE.LineBasicMaterial({color: 0xffffff, linewidth: 2});

// const materialS = new THREE.MeshToonMaterial({color: 0xffffff, wireframe: false});
const sun = new THREE.LineSegments(edges, materialL);

const dotGeom = new THREE.SphereGeometry(0.02, 16, 16)
const dotMat = new THREE.MeshBasicMaterial({color: 0xffa630 , wireframe: false})
const dotArray = []
const dotThetas = []
const dotPhis = []
const dotCount = 50


// need global flags for items being shown
const acceptableRadius = 0.5;
const triggerAbout = new THREE.Vector3(2.5, 4, -1.5);
const triggerProjects = new THREE.Vector3(2.5, 10, -1.5);
const triggerContact = new THREE.Vector3(2.5, 16, -1.5);
var aboutShown = false;
var projectsShown = false;
var contactShown = false;

//turnstile token
const widgetID = turnstile.render('#turnstile-container', {
    sitekey: "0x4AAAAAADp38nqxtbcjpt5Z",
    callback: function (token) {
        console.log("Succes");
    }
})




scene.add(sun);
sun.position.set(0, 3, 0);

for (let i = 0; i < dotCount; i++) {
    const dot = new THREE.Mesh(dotGeom, dotMat);
    scene.add(dot)

    let theta = Math.floor(getRandomDecimal(0, 360)) * (Math.PI / 180);
    let phi = Math.floor(getRandomDecimal(0, 360)) * (Math.PI / 180);


    const xdot = 0.5 * Math.sin(phi) * Math.cos(theta);
    const ydot =  0.5 * Math.cos(phi); + 3;
    const zdot = 0.5 * Math.sin(phi) * Math.sin(theta);


    dot.position.set(xdot, ydot, zdot);
    // console.log(`Dot position: ${xdot}, ${ydot}, ${zdot}`);

    dotArray.push(dot);
    dotThetas.push(theta);
    dotPhis.push(phi)
}



//custom 3d mountain model
loader.load('./mountain_alpine_style_gltf/scene.gltf', (gltf) => {
    scene.add(gltf.scene);
})


//immaculate camera positioning right here
camera.position.set(2.5, 0.05, -1.5);
camera.lookAt(0, 1.5, 0);
camera.getWorldDirection( perspectiveVector );


// functions for showing About, Projects, Contact
function showAbout() {
    // aboutContent.style.display = "block"
    aboutContent.classList.toggle('fadeInUp');
    projectsContent.classList.remove('fadeInUp');
    contactContent.classList.remove('fadeInUp');

    aboutShown = true;
    document.getElementById("about").style.color = "#ffa630";
    document.getElementById("projects").style.color = "white";
    document.getElementById("contact").style.color = "white";

}

function showProjects() {
    aboutContent.classList.remove('fadeInUp');
    projectsContent.classList.toggle('fadeInUp');
    contactContent.classList.remove('fadeInUp');

    projectsShown = true;
    document.getElementById("about").style.color = "white";
    document.getElementById("projects").style.color = "#ffa630";
    document.getElementById("contact").style.color = "white";
    // console.log("projects")

}

function showContact() {
    aboutContent.classList.remove('fadeInUp');
    projectsContent.classList.remove('fadeInUp');
    contactContent.classList.toggle('fadeInUp');

    contactShown = true;
    document.getElementById("about").style.color = "white";
    document.getElementById("projects").style.color = "white";
    document.getElementById("contact").style.color = "#ffa630";
}

function hideAll() {
    aboutContent.classList.remove('fadeInUp');
    projectsContent.classList.remove('fadeInUp');
    contactContent.classList.remove('fadeInUp');

    document.getElementById("about").style.color = 'white';
    document.getElementById("projects").style.color = 'white';
    document.getElementById("contact").style.color = 'white';

}


//animation loop
//this is required, otherwise the scene wont render

function animate() {

    sun.rotation.y += 0.01;
    

    

    for (let i = 0; i < dotCount; i++){

        dotPhis[i] = dotPhis[i] - (Math.PI / 180);

        const xdot = 0.6 * Math.sin(dotPhis[i]) * Math.cos(dotThetas[i]);
        const ydot = 0.6 * Math.cos(dotPhis[i]) + 3;
        const zdot = 0.6 * Math.sin(dotPhis[i]) * Math.sin(dotThetas[i]);

        dotArray[i].position.set( xdot, ydot, zdot );
    }


    // in the animation loop, do checks for camera heights
    const dAbout = camera.position.distanceTo(triggerAbout);
    const dProject = camera.position.distanceTo(triggerProjects);
    const dContact = camera.position.distanceTo(triggerContact);



    if (dAbout < acceptableRadius && !aboutShown){
        showAbout();
    }
    else if (dProject < acceptableRadius && !projectsShown){
        showProjects();
    }
    else if (dContact < acceptableRadius && !contactShown) {
        showContact();
    }
    else if (camera.position.y == 0.05){
        aboutShown = false;
        projectsShown = false;
        contactShown = false;
        hideAll();

    }

    renderer.render(scene, camera);
}

function scaffoldNotification(type, text) {
    // notifications will have some constants throughout
    // based on type, the symbol, text, and outline should change

    //parent notif div
    const newNotif = document.createElement('div');
    newNotif.classList.add("notification");
    newNotif.setAttribute("id", "notif");
     // changes
    

    // notif symbol
    const newNotifSymbol = document.createElement("span");
    newNotifSymbol.classList.add("material-symbols-outlined");
    newNotifSymbol.setAttribute("id", "notif-symbol");
     // changes

    // notif text
    const newNotifText = document.createElement("div");
    newNotifText.classList.add("notif-text");
    newNotifText.setAttribute("id", "notif-text");
    newNotifText.textContent = text;

    // close button
    const newNotifClose = document.createElement("span");
    newNotifClose.classList.add("material-symbols-outlined");
    newNotifClose.setAttribute("id", "close");
    newNotifClose.textContent = "close"

    if (type === "success") {
        newNotif.classList.add("success");
        newNotifSymbol.textContent = "mark_email_read";
    }
    else if (type === "warning") {
        newNotif.classList.add("warning");
        newNotifSymbol.textContent = "error";
    }
    else if (type === "failure") {
        newNotif.classList.add("failure");
        newNotifSymbol.textContent = "cancel";
    }

    newNotif.appendChild(newNotifSymbol);
    newNotif.appendChild(newNotifText);
    newNotif.appendChild(newNotifClose);

    document.body.appendChild(newNotif);
    
}

window.addEventListener("wheel", function(e) {
    // console.log(camera.position.y); 
    e.preventDefault();

    const scrollingSpeed = 0.01
    camera.position.y += (-1 * e.deltaY) * scrollingSpeed;

    camera.position.y = THREE.MathUtils.clamp(camera.position.y, 0.05, 17);

    if (camera.position.y  == 17){
        aboutShown = false;
        projectsShown = false;
        contactShown = false;
    }

}, {passive: false });

document.body.addEventListener('click', function(event) {

  if (event.target && event.target.id === "close"){

    const notification = event.target.closest("#notif");

    if (notification) {
      notification.remove();
    }
  }

});

button.addEventListener('click', function() {
    
    while (camera.position.y > 0.05){
        camera.position.y -= 0.01
    }
    hideAll();
    aboutShown = false;
    projectsShown = false;
    contactShown = false;


});

document.getElementById("submitButton").addEventListener ('click', async (event) => {
    // alert("Sorry! Backend API isn't working right now!");
    event.preventDefault();

    const responseToken = turnstile.getResponse(widgetID);
    
    const data = {"fname": "", "lname": "", "email": "", "text": "", "cf-turnstile-response": ""};
    data.fname = msgFirstName.value;
    data.lname = msgLastName.value;
    data.email = msgEmail.value;
    data.text = msgBody.value;
    data["cf-turnstile-response"] = responseToken;


    // API CALL

    const url = "https://emailapi-8vpa.onrender.com/sendFormData" // change this to prod API

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data),
        })

        const result = await response.json();

        // depending on the result we need to show the user different things
        if (response.status == 202){
            // success
            scaffoldNotification("success", "Your message has been sent successfully!");
        }
        else if (response.status == 422) {
            // error, some fields not filled out
            scaffoldNotification("warning", "Your form has some fields that are not filled out. Try again!");
        }
        else if (response.status == 400){
            // error, no fields filled out
            scaffoldNotification("warning", "Your form is missing some information. Try again!")
        }
        else if (response.status == 429){
            scaffoldNotification("failure", "You have exceeded the rate limit for sending emails! Try again in 1 hour.")
        }

    } catch (error) {
        // console.log(error.message);
        scaffoldNotification("failure", "There has been an issue sending your message. Please try again.");
    }

})

document.getElementById("about").addEventListener('click', function() {
    camera.position.y = 5;
    showAbout();
    aboutShown = false;
});

document.getElementById("projects").addEventListener('click', function() {
    camera.position.y = 11;
    showProjects();
    projectsShown = false;
});

document.getElementById("contact").addEventListener('click', function() {
    camera.position.y = 17;
    showContact();
    contactShown = false;
});

renderer.setAnimationLoop(animate);