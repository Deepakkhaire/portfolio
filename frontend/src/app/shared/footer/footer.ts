import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import {
  faInstagram,
  faLinkedinIn,
  faWhatsapp,
  faCodepen,
  faGithub
} from '@fortawesome/free-brands-svg-icons';
@Component({
  imports: [FontAwesomeModule],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  socialLinks = [
    { name: 'Instagram', icon: faInstagram, url: 'https://www.instagram.com/mr_dk_0358/' },
    { name: 'LinkedIn', icon: faLinkedinIn, url: 'https://www.linkedin.com/in/deepak-khaire-2993b11b5/' },
    { name: 'WhatsApp', icon: faWhatsapp, url: 'https://wa.me/9172888406' },
    { name: 'CodePen', icon: faCodepen, url: 'https://codepen.io/deepakkhaire98' },
    { name: 'GitHub', icon: faGithub, url: 'https://github.com/Deepakkhaire' }
  ];

}
