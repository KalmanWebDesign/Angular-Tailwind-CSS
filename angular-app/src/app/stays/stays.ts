import { SlicePipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-stays',
  imports: [
    SlicePipe
  ],
  templateUrl: './stays.html',
  styleUrl: './stays.css'
})
export class Stays {
  hotels = [
    {
      id: 1,
      name: 'Oceanview Resort',
      location: 'Maldives',
      description: 'A luxurious beachside retreat with stunning ocean views.',
      pricePerNight: 350,
      imageUrl: '/maldives.jpg',
      rating: 4.8,
    },
    {
      id: 2,
      name: 'Cozy Stay',
      location: 'Sweden',
      description: 'Cozy stay in the heart of the Sweden with ski-in access.',
      pricePerNight: 280,
      imageUrl: '/sweden.jpg',
      rating: 4.6,
    },
    {
      id: 3,
      name: 'Beach Paradise',
      location: 'Cozumel',
      description: 'Luxury beach resort in Cozumel with gorgeous views.',
      pricePerNight: 400,
      imageUrl: '/cozumel.jpg',
      rating: 4.7,
    }
  ]
}
