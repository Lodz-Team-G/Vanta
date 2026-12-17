import { Component, OnInit, OnDestroy, ViewChild, ElementRef, ChangeDetectorRef, inject, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { HttpClientService } from '../../../../services/common/http-client-service';
import { CartService } from '../../../../services/common/cart.service';
import { MatDialog } from '@angular/material/dialog';
import { AuthService } from '../../../../services/common/auth.service';
import { AuthDialog } from '../../auth-dialog/auth-dialog';
import { ProductMeta, calcDiscountedPrice, getProductMeta } from '../../../../services/common/product-meta';


@Component({
  selector: 'app-product',
  imports: [
    RouterLink,
    MatIconModule,
    MatButtonModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './product.html',
  styleUrl: './product.scss',
})
export class Product implements OnInit, OnDestroy {

  private route = inject(ActivatedRoute);
  private httpClientService = inject(HttpClientService);
  private cartService = inject(CartService);
  private initialView3D: boolean = false;
  isArLanding: boolean = false;

  product: any = null;
  productId: string = '';
  selectedImage: string = '';
  modelUrl: string = '';
  show3D: boolean = false;
  quantity: number = 1;
  addedToBag: boolean = false;
  showQrModal: boolean = false;
  qrCodeUrl: string = '';

  loading: boolean = true;
  error: boolean = false;

  ngOnInit(): void {
    const view = this.route.snapshot.queryParamMap.get('view');
    this.initialView3D = view === '3d' || view === 'ar';
    this.isArLanding = view === 'ar';
    this.route.paramMap.subscribe(params => {
      this.productId = params.get('id') || '';

      if (this.productId) {
        this.getProduct(this.productId);
      } else {
        this.loading = false;
        this.error = true;
      }
    });
  }

  getProduct(id: string): void {
    this.loading = true;
    this.error = false;

    this.httpClientService.get<any>({
      controller: 'products'
    }, id).subscribe({
      next: (product) => {
        this.product = product;

        const mainImg = product.productImages?.find((img: any) => img.isMain) || product.productImages?.[0];
        this.selectedImage = mainImg?.imageUrl || mainImg?.url || '/img/placeholder.png';

        this.modelUrl = this.resolveModelUrl(product);
        this.productMeta = getProductMeta(product?.name);
        this.show3D = this.initialView3D && !!this.modelUrl;
        this.quantity = product.stock > 0 ? 1 : 0;
        this.loading = false;
      },
      error: (error) => {
        console.error(error);
        this.loading = false;
        this.error = true;
      }
    });
  }

  private resolveModelUrl(product: any): string {
    const apiUrl = product.modelUrl || product.productModel?.modelUrl;
    if (apiUrl) return apiUrl;

    const name = (product.name || '').toLowerCase();

    if (name.includes('desk')) return '/models/gaming-desk.glb';
    if (name.includes('headphone')) return '/models/headphone.glb';
    if (name.includes('mouse')) return '/models/mouse.glb';
    if (name.includes('chair')) return '/models/folding-camping-chair.glb';
    if (name.includes('stool')) return '/models/counter-height-stool.glb';
    if (name.includes('winter') || name.includes('hat') || name.includes('beanie')) return '/models/winter-hat.glb';
    if (name.includes('cap')) return '/models/cap.glb';
    if (name.includes('cup') || name.includes('mug')) return '/models/cup2.glb';
    if (name.includes('light') || name.includes('lamp')) return '/models/light.glb';
    if (name.includes('ball')) return '/models/ball.glb';

    return '';
  }

  selectImage(url: string): void {
    this.selectedImage = url;
    this.show3D = false;
  }

  toggle3D(): void {
    if (this.modelUrl) {
      this.show3D = !this.show3D;
    }
  }

  increaseQuantity(): void {
    if (this.quantity < this.product.stock) {
      this.quantity++;
    }
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToBag(): void {
    if (!this.product || (Number(this.product.stock) || 0) <= 0 || this.quantity <= 0) return;
    this.cartService.addItem(this.product, this.quantity, this.selectedImage);
    this.addedToBag = true;
    setTimeout(() => (this.addedToBag = false), 2000);
  }

  toggleQrModal(): void {
    this.showQrModal = !this.showQrModal;

    if (this.showQrModal && typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('view', 'ar');
      this.qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=10&data=${encodeURIComponent(url.toString())}`;
    }
  }

  private dialog = inject(MatDialog);
  authService = inject(AuthService);
  productMeta: ProductMeta | null = null;

  get subscriberPrice(): number {
    if (!this.product || !this.productMeta) return Number(this.product?.price) || 0;
    return calcDiscountedPrice(Number(this.product.price) || 0, this.productMeta.discount);
  }

  get effectivePrice(): number {
    if (this.authService.isLoggedIn() && this.productMeta) {
      return this.subscriberPrice;
    }
    return Number(this.product?.price) || 0;
  }

  openAuthDialog(): void {
    this.dialog.open(AuthDialog, { width: '450px', maxWidth: '95vw' });
  }
  @ViewChild('arVideo') arVideoRef?: ElementRef<HTMLVideoElement>;
  private cdr = inject(ChangeDetectorRef);
  private cameraStream: MediaStream | null = null;
  cameraArActive: boolean = false;
  cameraError: string = '';

  ngOnDestroy(): void {
    this.stopCameraAr();
  }

  async startCameraAr(): Promise<void> {
    if (!this.modelUrl || typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      this.cameraError = 'Camera is not supported in this browser.';
      return;
    }

    this.cameraError = '';

    try {
      this.cameraStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false
      });

      this.cameraArActive = true;
      this.cdr.detectChanges();

      const video = this.arVideoRef?.nativeElement;
      if (video) {
        video.srcObject = this.cameraStream;
        await video.play().catch(() => {});
      }
    } catch {
      this.cameraError = 'Camera permission denied or no camera available.';
      this.stopCameraAr();
    }
  }

  stopCameraAr(): void {
    if (this.cameraStream) {
      this.cameraStream.getTracks().forEach(track => track.stop());
      this.cameraStream = null;
    }
    this.cameraArActive = false;
  }
}