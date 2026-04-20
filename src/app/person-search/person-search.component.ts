import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-person-search',
  templateUrl: './person-search.component.html',
  styleUrls: ['./person-search.component.css']
})
export class PersonSearchComponent {

  persons = [
    { name: 'Manoel Pinheiro', city: 'Uberlândia', state: 'MG', status: true },
    { name: 'Sebastião Silva', city: 'São Paulo', state: 'SP', status: false },
    { name: 'Carla Souza', city: 'Florianopolis', state: 'SC', status: true },
    { name: 'Paulo Roberto', city: 'Curitiba', state: 'PR', status: true },
    { name: 'Pedro Oliveira', city: 'Rio de Janeiro', state: 'RJ', status: false },
    { name: 'Manoel Pinheiro', city: 'Uberlândia', state: 'MG', status: true },
    { name: 'Maurício Manfro', city: 'Rio de Janeiro', state: 'RJ', status: false },
    { name: 'Paulo João', city: 'Uberlândia', state: 'MG', status: true },
    { name: 'Dunho Silva', city: 'São Paulo', state: 'SP', status: false },
    { name: 'Duilho Pinheiro', city: 'São Paulo', state: 'SP', status: true },
  ];

}
