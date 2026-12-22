import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit,
  OnDestroy,
  Inject,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import * as THREE from 'three';

@Component({
  selector: 'app-avatar-3d',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './avatar-3d.html',
  styleUrl: './avatar-3d.css',
})
export class Avatar3D implements AfterViewInit, OnDestroy {
  @ViewChild('rendererCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('container') containerRef!: ElementRef<HTMLDivElement>;

  isLoading = signal(true);

  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private coinGroup!: THREE.Group;
  private keyLight!: THREE.DirectionalLight;
  private fillLight!: THREE.DirectionalLight;
  private animationFrameId?: number;

  // Interactive 3D tilt state (no full 360 rotation)
  private targetRotationY = 0;
  private targetRotationX = 0;
  private currentRotationY = 0;
  private currentRotationX = 0;
  private resizeObserver?: ResizeObserver;

  constructor(@Inject(PLATFORM_ID) private platformId: object) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.initThree();
    this.createGlowingPhotoCoin();
  }

  ngOnDestroy(): void {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    this.resizeObserver?.disconnect();
    this.renderer?.dispose();
  }

  private initThree(): void {
    const canvas = this.canvasRef.nativeElement;
    const container = this.containerRef.nativeElement;
    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;

    // Scene
    this.scene = new THREE.Scene();

    // Camera - distance so coin is fully visible with no clipping
    this.camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    this.camera.position.set(0, 0, 3.1);

    // WebGL Renderer with transparency & high performance
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Studio Lighting for metallic sheen & warm glow
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
    this.scene.add(ambientLight);

    // Dynamic warm key light (responds to cursor for gleaming reflections)
    this.keyLight = new THREE.DirectionalLight(0xff8a5b, 2.8);
    this.keyLight.position.set(3, 4, 4);
    this.scene.add(this.keyLight);

    // Cool rim light (teal)
    this.fillLight = new THREE.DirectionalLight(0x2dd4bf, 2.0);
    this.fillLight.position.set(-3, -2, 3);
    this.scene.add(this.fillLight);

    const topSpecularLight = new THREE.DirectionalLight(0xffffff, 1.4);
    topSpecularLight.position.set(0, 5, 2);
    this.scene.add(topSpecularLight);

    // Resize handling
    this.resizeObserver = new ResizeObserver(() => this.onResize());
    this.resizeObserver.observe(container);

    // Start render loop
    this.animate();
  }

  private createGlowingPhotoCoin(): void {
    this.coinGroup = new THREE.Group();

    const textureLoader = new THREE.TextureLoader();

    // Load Profile Photo for front face
    textureLoader.load('images/profile.png', (photoTexture) => {
      photoTexture.colorSpace = THREE.SRGBColorSpace;
      photoTexture.minFilter = THREE.LinearMipmapLinearFilter;
      photoTexture.generateMipmaps = true;

      // 1. Materials
      const edgeMaterial = new THREE.MeshStandardMaterial({
        color: 0x1f293d,
        metalness: 0.95,
        roughness: 0.18,
      });

      const frontMaterial = new THREE.MeshStandardMaterial({
        map: photoTexture,
        metalness: 0.08,
        roughness: 0.45,
      });

      const backMaterial = new THREE.MeshStandardMaterial({
        color: 0x111827,
        metalness: 0.9,
        roughness: 0.3,
      });

      // 2. 3D Medallion Cylinder (Upright orientation)
      const cylinderGeo = new THREE.CylinderGeometry(0.95, 0.95, 0.08, 64);
      cylinderGeo.rotateX(Math.PI / 2);
      cylinderGeo.rotateZ(Math.PI / 2);

      const medallion = new THREE.Mesh(cylinderGeo, [
        edgeMaterial,
        frontMaterial,
        backMaterial,
      ]);
      this.coinGroup.add(medallion);

      // 3. Glowing Metallic Beveled Outer Rim
      const rimGeo = new THREE.TorusGeometry(0.97, 0.038, 16, 64);
      const rimMat = new THREE.MeshStandardMaterial({
        color: 0xff8a5b,
        metalness: 0.96,
        roughness: 0.14,
      });
      const outerRim = new THREE.Mesh(rimGeo, rimMat);
      this.coinGroup.add(outerRim);

      // 4. Subtle Inner Gold Framing Ring
      const innerBevelGeo = new THREE.TorusGeometry(0.94, 0.015, 16, 64);
      const innerBevelMat = new THREE.MeshStandardMaterial({
        color: 0xf6c85f,
        metalness: 0.9,
        roughness: 0.2,
      });
      const innerBevel = new THREE.Mesh(innerBevelGeo, innerBevelMat);
      innerBevel.position.z = 0.042;
      this.coinGroup.add(innerBevel);

      this.scene.add(this.coinGroup);
      this.isLoading.set(false);
    });
  }

  private animate = (): void => {
    this.animationFrameId = requestAnimationFrame(this.animate);

    if (this.coinGroup) {
      // Smooth interpolation towards cursor tilt (subtle 3D parallax, NO full rotation)
      this.currentRotationY += (this.targetRotationY - this.currentRotationY) * 0.08;
      this.currentRotationX += (this.targetRotationX - this.currentRotationX) * 0.08;

      // Gentle floating breathing animation (alive & steady)
      const time = performance.now() * 0.0016;
      const floatingY = Math.sin(time) * 0.035;
      const microTilt = Math.cos(time * 0.7) * 0.015;

      this.coinGroup.position.y = floatingY;
      this.coinGroup.rotation.y = this.currentRotationY + microTilt;
      this.coinGroup.rotation.x = this.currentRotationX;
    }

    this.renderer.render(this.scene, this.camera);
  };

  private onResize(): void {
    if (!this.containerRef?.nativeElement || !this.renderer) return;
    const width = this.containerRef.nativeElement.clientWidth;
    const height = this.containerRef.nativeElement.clientHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  // Interactive 3D tilt & dynamic reflection following cursor (no 360 spin)
  onMouseMove(e: MouseEvent): void {
    const rect = this.containerRef.nativeElement.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    // Normalized from -1 to 1
    const normX = (x - 0.5) * 2;
    const normY = (y - 0.5) * 2;

    // Subtle 3D perspective tilt (clamped to max ±15 degrees)
    this.targetRotationY = normX * 0.26;
    this.targetRotationX = -normY * 0.2;

    // Dynamically shift key light so metallic edge gleams along cursor direction
    if (this.keyLight) {
      this.keyLight.position.x = 3 + normX * 2.5;
      this.keyLight.position.y = 4 - normY * 2.5;
    }
  }

  onMouseLeave(): void {
    // Smoothly return to center
    this.targetRotationY = 0;
    this.targetRotationX = 0;

    if (this.keyLight) {
      this.keyLight.position.set(3, 4, 4);
    }
  }
}
