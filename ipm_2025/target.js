
// Target class (position and width)
class Target {
  constructor(x, y, w, l, id, color) {
    this.x = x;
    this.y = y;
    this.width = w;
    this.label = l;
    this.id = id;

    this.color = (color instanceof p5.Color) ? color : color(0, 0, 0);

    // Efeitos
    this.clickedFlashTimer = 0;  // flash
    this.bounceScale = 1;        // bounce
    this.targetBounceScale = 1;
    this.bounceTimer = 0;
    this.selected = false;       // histórico visual
  }

  // Verifica clique e ativa o bounce
  clicked(mouse_x, mouse_y) {
    const isInside = (
      mouse_x >= this.x - 60 &&
      mouse_x <= this.x + 60 &&
      mouse_y >= this.y - 80 / 2 &&
      mouse_y <= this.y + 80 / 2
    );

    if (isInside) {
      this.clickedFlashTimer = 0;
      this.bounceTimer = 5;
      this.targetBounceScale = 1.15;
      return true;
    }

    return false;
  }

  // Hover
  isHovered(mouse_x, mouse_y) {
    return (
      mouse_x >= this.x - 60 &&
      mouse_x <= this.x + 60 &&
      mouse_y >= this.y - 80 / 2 &&
      mouse_y <= this.y + 80 / 2
    );
  }

  draw() {
    let isHovering = this.isHovered(mouseX, mouseY);

    // Bounce animation (extra escala)
    if (this.bounceTimer > 0) {
      this.bounceTimer--;
      if (this.bounceTimer === 0) {
        this.targetBounceScale = 1;
      }
    }
    this.bounceScale = lerp(this.bounceScale, this.targetBounceScale, 0.3);

    // Zoom normal ao hover
    let scaleFactor = isHovering ? 1.15 : 1;
    let finalScale = scaleFactor * this.bounceScale;

    // Cor de fundo com histórico visual
    let baseColor = this.color;
    if (this.selected) {
      baseColor = color(red(baseColor), green(baseColor), blue(baseColor), 100); // menor opacidade
    }

    if (this.clickedFlashTimer > 0) {
      fill(lerpColor(baseColor, color(255), 0.6));
      this.clickedFlashTimer--;
    } else if (isHovering) {
      fill(lerpColor(baseColor, color(255), 0.2));
    } else {
      fill(baseColor);
    }

    noStroke();
    rectMode(CENTER);
    let w = 120 * finalScale;
    let h = 80 * finalScale;
    rect(this.x, this.y, w, h, 10);

    // Contorno
    stroke(0);
    strokeWeight(2);
    noFill();
    rect(this.x, this.y, w, h, 10);

    // Texto
    textFont("Arial");
    textAlign(LEFT, CENTER);
    fill(255);

    let prefix = this.label.substring(0, 2);
    let suffix = this.label.substring(2);

    textSize(23 * finalScale);
    let prefixWidth = textWidth(prefix);
    textSize(16 * finalScale);
    let suffixWidth = textWidth(suffix);
    let totalWidth = prefixWidth + suffixWidth;

    let startX = this.x - totalWidth / 2;

    textSize(23 * finalScale);
    text(prefix, startX, this.y);
    textSize(16 * finalScale);
    text(suffix, startX + prefixWidth, this.y);
  }
}
