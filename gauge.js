class Gauge {
    constructor(canvasId, minValue, maxValue, unit = '') {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.minValue = minValue;
        this.maxValue = maxValue;
        this.unit = unit;
        this.value = minValue;
        this.centerX = this.canvas.width / 2;
        this.centerY = this.canvas.height / 2;
        this.radius = Math.min(this.centerX, this.centerY) - 20;
    }

    setValue(value) {
        this.value = Math.max(this.minValue, Math.min(this.maxValue, value));
        this.draw();
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.drawBackground();
        this.drawScale();
        this.drawNeedle();
        this.drawValue();
    }

    drawBackground() {
        // Outer circle
        this.ctx.fillStyle = '#f9f9f9';
        this.ctx.beginPath();
        this.ctx.arc(this.centerX, this.centerY, this.radius, 0, 2 * Math.PI);
        this.ctx.fill();

        // Border
        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
    }

    drawScale() {
        const startAngle = Math.PI * 0.75;
        const endAngle = Math.PI * 2.25;
        const angleRange = endAngle - startAngle;

        // Major tick marks
        for (let i = 0; i <= 10; i++) {
            const angle = startAngle + (angleRange / 10) * i;
            const value = this.minValue + ((this.maxValue - this.minValue) / 10) * i;

            const tickInner = this.radius - 20;
            const tickOuter = this.radius - 5;

            const x1 = this.centerX + tickInner * Math.cos(angle);
            const y1 = this.centerY + tickInner * Math.sin(angle);
            const x2 = this.centerX + tickOuter * Math.cos(angle);
            const y2 = this.centerY + tickOuter * Math.sin(angle);

            this.ctx.strokeStyle = '#333';
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.moveTo(x1, y1);
            this.ctx.lineTo(x2, y2);
            this.ctx.stroke();

            // Labels
            const labelRadius = this.radius - 40;
            const labelX = this.centerX + labelRadius * Math.cos(angle);
            const labelY = this.centerY + labelRadius * Math.sin(angle);

            this.ctx.fillStyle = '#333';
            this.ctx.font = 'bold 12px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.fillText(Math.round(value), labelX, labelY);
        }

        // Color zones
        this.drawColorZone(startAngle, startAngle + angleRange * 0.3, '#4CAF50'); // Green
        this.drawColorZone(startAngle + angleRange * 0.3, startAngle + angleRange * 0.7, '#FFC107'); // Yellow
        this.drawColorZone(startAngle + angleRange * 0.7, endAngle, '#F44336'); // Red
    }

    drawColorZone(startAngle, endAngle, color) {
        this.ctx.fillStyle = color;
        this.ctx.globalAlpha = 0.15;
        this.ctx.beginPath();
        this.ctx.arc(this.centerX, this.centerY, this.radius - 10, startAngle, endAngle);
        this.ctx.lineTo(this.centerX, this.centerY);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.globalAlpha = 1;
    }

    drawNeedle() {
        const startAngle = Math.PI * 0.75;
        const endAngle = Math.PI * 2.25;
        const angleRange = endAngle - startAngle;

        const valuePercent = (this.value - this.minValue) / (this.maxValue - this.minValue);
        const angle = startAngle + angleRange * valuePercent;

        // Needle
        const needleLength = this.radius - 30;
        const needleX = this.centerX + needleLength * Math.cos(angle);
        const needleY = this.centerY + needleLength * Math.sin(angle);

        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 3;
        this.ctx.beginPath();
        this.ctx.moveTo(this.centerX, this.centerY);
        this.ctx.lineTo(needleX, needleY);
        this.ctx.stroke();

        // Center circle
        this.ctx.fillStyle = '#333';
        this.ctx.beginPath();
        this.ctx.arc(this.centerX, this.centerY, 8, 0, 2 * Math.PI);
        this.ctx.fill();
    }

    drawValue() {
        this.ctx.fillStyle = '#333';
        this.ctx.font = 'bold 24px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(
            `${this.value.toFixed(1)} ${this.unit}`,
            this.centerX,
            this.centerY + 60
        );
    }
}
