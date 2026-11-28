class Ball {
    constructor(ctx, speed, color, maxRadius, preset="particles") {
        this.ctx = ctx;
        // this.x = (Math.random() * ctx.canvas.width) - maxRadius;
        this.x = ctx.canvas.width / 2;
        this.y = ctx.canvas.height / 2 + maxRadius;
        this.color = color;
        this.speed = speed;
        this.radius = maxRadius;
        this.initialRadius = 0;
        this.preset = preset;

        this.vx = 0;
        this.vy = 0;

        this.setPreset();
    }

    drawBall() {
        this.ctx.beginPath();
        this.ctx.arc(this.x, this.y, this.radius,0, Math.PI*2);
        this.ctx.fillStyle = this.color;
        this.ctx.fill();
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.initialRadius < this.radius) {
            this.initialRadius += 0.5;
        }

        this.drawBall();
    }

    getBallDirection(vxVal, vyVal) {
        this.vx = vxVal
        this.vy = vyVal
    }

    ballOutOfCanvas() {
        if (this.x < -50 || this.x > this.ctx.canvas.width + 50 || this.y < -50 || this.y > this.ctx.canvas.height + 50) {
            return true;
        }
    }

    setPreset() {
        let vx = 0;
        let vy = 0;
        switch (this.preset) {
            case "particles":
                const angle = Math.random() * Math.PI * 2;
                vx = Math.cos(angle) * this.speed;
                vy = Math.sin(angle) * this.speed;
                this.getBallDirection(vx, vy);
                return;
            case "rain":
                this.x = Math.random() * this.ctx.canvas.width;
                this.y = 0;
                vx = this.vx = (Math.random() - 0.5) * .3; // gentle left/right sway
                vy = this.speed;
                this.getBallDirection(vx, vy);
                return;
            case "invertedRain":
                this.x = Math.random() * this.ctx.canvas.width;
                this.y = this.ctx.canvas.height;
                vx = this.vx = (Math.random() - 0.5) * .3; // gentle left/right sway
                vy = -this.speed;
                this.getBallDirection(vx, vy);
                return;
        }
    }

}

export default Ball;