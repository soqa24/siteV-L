import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

export function initLightBox() {
  GLightbox({
    selector: '.glightbox',
    touchNavigation: true,
    loop: true,
    autoplayVideos: true,
    closeOnOutsideClick: true,
    keyboardNavigation: true
  });
}