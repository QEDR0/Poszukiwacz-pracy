import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, of } from 'rxjs';

export interface JobOffer {
  id: string | number;
  title: string;
  company_name: string;
  candidate_required_location: string;
  salary: string;
  description: string;
  company_logo: string;
  url: string;
  publication_date: string;
}

@Injectable({
  providedIn: 'root'
})
export class JobService {
  private mockJobs: JobOffer[] = [
    {
      id: 'mock-1',
      title: 'Senior Frontend Developer (React/Angular)',
      company_name: 'TechCorp Solutions',
      candidate_required_location: 'Warszawa (Zdalnie)',
      salary: '18 000 - 25 000 PLN',
      description: 'Szukamy doświadczonego programisty do budowy nowoczesnych interfejsów w technologii Angular. Wymagana znajomość TypeScript oraz RxJS.',
      company_logo: '',
      url: 'https://example.com',
      publication_date: new Date().toISOString()
    },
    {
      id: 'mock-2',
      title: 'Junior JavaScript Engineer',
      company_name: 'StartUp Hub',
      candidate_required_location: 'Kraków (Hybrydowo)',
      salary: '8 000 - 12 000 PLN',
      description: 'Dołącz do naszego dynamicznego zespołu! Szukamy osoby, która chce rozwijać swoje umiejętności w czystym JavaScript oraz nowoczesnych frameworkach.',
      company_logo: '',
      url: 'https://example.com',
      publication_date: new Date().toISOString()
    },
    {
      id: 'mock-3',
      title: 'Product Designer',
      company_name: 'Creative Agency',
      candidate_required_location: 'Wrocław (Biuro)',
      salary: '12 000 - 18 000 PLN',
      description: 'Projektuj piękne i użyteczne aplikacje mobilne i webowe. Wymagana znajomość Figmy oraz podstawowych zasad UX/UI.',
      company_logo: '',
      url: 'https://example.com',
      publication_date: new Date().toISOString()
    },
    {
      id: 'mock-4',
      title: 'Fullstack Developer (Node.js/Angular)',
      company_name: 'Cloud Soft',
      candidate_required_location: 'Zdalnie',
      salary: '20 000 - 30 000 PLN',
      description: 'Praca nad dużym systemem rozproszonym. Szukamy osoby z doświadczeniem zarówno w backendzie jak i frontendzie.',
      company_logo: '',
      url: 'https://example.com',
      publication_date: new Date().toISOString()
    },
    {
      id: 'mock-5',
      title: 'Barista / Obsługa kawiarni',
      company_name: 'Aromatyczna Przystań',
      candidate_required_location: 'Warszawa (Centrum)',
      salary: '4 500 - 5 500 PLN',
      description: 'Pasjonujesz się kawą? Dołącz do nas! Oferujemy szkolenia baristyczne, pracę w młodym zespole i pyszną kawę bez limitu.',
      company_logo: '',
      url: 'https://example.com',
      publication_date: new Date().toISOString()
    },
    {
      id: 'mock-6',
      title: 'Specjalista ds. Marketingu',
      company_name: 'Global Media',
      candidate_required_location: 'Poznań (Hybrydowo)',
      salary: '7 000 - 10 000 PLN',
      description: 'Szukamy kreatywnej osoby do prowadzenia kampanii w social media oraz zarządzania marką naszych klientów.',
      company_logo: '',
      url: 'https://example.com',
      publication_date: new Date().toISOString()
    },
    {
      id: 'mock-7',
      title: 'Księgowy / Księgowa',
      company_name: 'Tax & Finance Solutions',
      candidate_required_location: 'Gdańsk',
      salary: '8 500 - 13 000 PLN',
      description: 'Samodzielne prowadzenie ksiąg rachunkowych, sporządzanie deklaracji podatkowych oraz sprawozdań finansowych.',
      company_logo: '',
      url: 'https://example.com',
      publication_date: new Date().toISOString()
    },
    {
      id: 'mock-8',
      title: 'Kurier Miejski',
      company_name: 'FastDelivery',
      candidate_required_location: 'Łódź',
      salary: '5 000 - 7 500 PLN',
      description: 'Dostarczanie przesyłek na terenie miasta. Elastyczny grafik, możliwość pracy własnym rowerem lub samochodem służbowym.',
      company_logo: '',
      url: 'https://example.com',
      publication_date: new Date().toISOString()
    },
    {
      id: 'mock-9',
      title: 'Przedstawiciel Handlowy',
      company_name: 'Eco-Energy Systems',
      candidate_required_location: 'Cała Polska (Teren)',
      salary: '6 000 - 15 000 PLN (Podstawa + Prowizja)',
      description: 'Sprzedaż systemów fotowoltaicznych dla klientów indywidualnych i biznesowych. Wysokie prowizje od sprzedaży.',
      company_logo: '',
      url: 'https://example.com',
      publication_date: new Date().toISOString()
    }
  ];

  constructor(private http: HttpClient) {}

  getJobs(): Observable<JobOffer[]> {
    return of(this.mockJobs);
  }

  getJobById(id: string | number): Observable<JobOffer | undefined> {
    const job = this.mockJobs.find(j => j.id.toString() === id.toString());
    return of(job);
  }
}
