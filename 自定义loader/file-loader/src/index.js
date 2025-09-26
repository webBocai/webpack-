import video from './assets/video/test.mp4';
import d from './assets/img/d.jpg';

const videoElement = document.createElement('video');
videoElement.src = video;
videoElement.controls = true;
document.body.appendChild(videoElement);

const imageElement = document.createElement('img');
imageElement.src = d;
document.body.appendChild(imageElement);
