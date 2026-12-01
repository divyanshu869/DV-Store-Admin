
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { FormsModule } from '@angular/forms';
import { ProductService, ProductData } from '../product-service';

@Component({
  standalone: true,
  imports: [FormsModule],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product implements OnInit {

  searchText = '';
  selectedCategory = 'all';

  products: ProductData[] = [];

  loading = true;

  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.productService.getProducts().subscribe({

      next: (response) => {

        this.products = response.products;

        this.loading = false;

        this.cdr.detectChanges();

        console.log('Products loaded:', this.products);

      },

      error: (error) => {

        console.error('Error fetching products:', error);

        this.loading = false;

      }

    });

  }

  get totalProducts(): number {
    return this.products.length;
  }

  get inStock(): number {
    return this.products.filter(
      (product) => product.stock > 10
    ).length;
  }

  get lowStock(): number {
    return this.products.filter(
      (product) => product.stock > 0 && product.stock <= 10
    ).length;
  }

  get outOfStock(): number {
    return this.products.filter(
      (product) => product.stock === 0
    ).length;
  }

  get filteredProducts(): ProductData[] {

    return this.products.filter((product) => {

      const search = this.searchText.trim().toLowerCase();

      const matchesSearch =
        product.title.toLowerCase().includes(search) ||
        product.id.toString().includes(search);

      const matchesCategory =
        this.selectedCategory === 'all' ||
        product.category === this.selectedCategory;

      return matchesSearch && matchesCategory;

    });

  }

}
