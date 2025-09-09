import { Component, Input, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { FormUtils } from '@/utils/form-utils';
import { Product } from '@/products/interfaces/product.interface';
import { ProductsService } from '@/products/services/products.service';

@Component({
  selector: 'product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit, OnChanges {

  @Input() product!: Product;
  productForm: FormGroup;
  sizes: string[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  showSuccessAlert: boolean = false;
  tempImages: string[] = [];
  imageFileList: FileList | null = null;

  imagesToCarousel: string[] = [];

  constructor(
    private fb: FormBuilder,
    private productsService: ProductsService,
    private router: Router
  ) {
    this.productForm = this.fb.group({
      title:        ['', Validators.required],
      description:  ['', Validators.required],
      slug:         ['', [Validators.required, Validators.pattern(FormUtils.slugPattern)]],
      price:        [0, [Validators.required, Validators.min(0)]],
      stock:        [0, [Validators.required, Validators.min(0)]],
      sizes:        [['']],
      images:       [[]],
      tags:         [''],
      gender:       ['men', [Validators.required, Validators.pattern(/men|women|kid|unisex/)]],
    });
  }

  ngOnInit(): void {
    this.setFormValue(this.product);
    this.refreshImagesToCarousel();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['product']) {
      this.refreshImagesToCarousel();
    }
  }

  private refreshImagesToCarousel(): void {
    const productImages = this.product?.images ?? [];
    this.imagesToCarousel = [
      ...productImages,
      ...this.tempImages,
    ];
  }

  setFormValue(formLike: Partial<Product>) {
    this.productForm.reset(this.product as any);
    this.productForm.patchValue({ tags: formLike.tags?.join(', ') });
  }

  onSizeClicked(size: string) {
    const currentSizes = this.productForm.value.sizes || [];
    if (currentSizes.includes(size)) {
      currentSizes.splice(currentSizes.indexOf(size), 1);
    } else {
      currentSizes.push(size);
    }
    this.productForm.patchValue({ sizes: currentSizes });
  }

  onSubmit() {
    const isValid = this.productForm.valid;
    this.productForm.markAllAsTouched();

    if (!isValid) return;
    const formValue = this.productForm.value;

    const productLike: Partial<Product> = {
      ...(formValue as any),
      tags:
        formValue.tags
          ?.toLowerCase()
          .split(',')
          .map((tag: string) => tag.trim()) ?? [],
    };

    if (this.product.id === 'new') {
      this.productsService.createProduct(productLike, this.imageFileList ?? undefined).subscribe( (product) => {
        console.log("producto creado", product);
        this.showSavedAlert();
        this.router.navigate(['/admin/products', product.id]);

      });
    } else {
      this.productsService.updateProduct(this.product.id, productLike, this.imageFileList ?? undefined).subscribe( (product) => {
        console.log("producto actualizado", product);
        this.showSavedAlert();

      });
    }
  }

  private showSavedAlert() {
    this.showSuccessAlert = true;
    setTimeout(() => {
      this.showSuccessAlert = false;
    }, 3000);
  }

  onFilesChanged(event: Event) {
    const fileList = (event.target as HTMLInputElement).files;
    // this.tempImages = [];
    this.imageFileList = fileList;
    const imageUrls = Array.from(fileList || []).map(file => {
      return URL.createObjectURL(file);
    });

    this.tempImages.push(...imageUrls);
    this.refreshImagesToCarousel();

  }

}
