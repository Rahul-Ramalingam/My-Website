import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ContactFormComponent } from './contact-form/contact-form.component';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { style } from '@angular/animations';

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.css']
})
export class LandingPageComponent implements OnInit, OnDestroy {

  isMobilePhone:boolean = false;

  name : string = "";
  email: string = "";
  message: string = "";

  roles:string[] = ["Full Stack Developer", "Flutter App Dev", "AI Enthusiast"];
  rolesPointer:number = 0;
  numberOfParticles:number = 25;

  constructor(public dialog: MatDialog, private _layoutObserver: BreakpointObserver) { }

  ngOnInit(): void {
    document.body.style.overflow = 'hidden';

    this._layoutObserver.observe(Breakpoints.Handset)
   .subscribe(result => {
      if (result.matches) {
        this.numberOfParticles = 15;
        this.isMobilePhone = true;
      }
   })

    const colors = ["#00FFF0", "#D9D9D9", "#F45656", "#FF9900", "#FFC700"];
    generateRandomParticles(this.numberOfParticles, colors, this.isMobilePhone);
    setTimeout(() =>{     
      this.type(document.getElementById('replace'), this.roles[this.rolesPointer],0);
   },1000);
  }

  ngOnDestroy(): void {
    document.body.style.overflow = 'visible';
  }

  openDialog() {
    const dialogRef = this.dialog.open(ContactFormComponent,
      {
        width: this.isMobilePhone ? '90vw' : '450px',
        maxWidth: this.isMobilePhone ? '95vw' : '600px',
        enterAnimationDuration: '200ms',
        exitAnimationDuration: '200ms',
        data: { name:this.name, email:this.email, message:this.message }
      });
    dialogRef.afterClosed().subscribe(
      result => {
        console.log(result);
      }
    )
  }

  type($el:any, text:string, position:number) {
    if (text.length >= position) {
      var rchars = 'qwerty';
      if (position % 3 == 0 && Math.random() > 0.7) {
        var typo;
        var chr = text.substring(position, 1);
        if (chr == chr.toUpperCase()) { typo = chr.toLowerCase(); }
        else { typo = rchars.substring(Math.floor(Math.random() * rchars.length), 1); }
        $el.innerHTML = text.substring(0, position - 1) + typo + '_';
        setTimeout(() => { this.type($el, text, position - 1); }, 200)
      }
      else {
        $el.innerHTML = (text.substring(0, position) + '_');
        setTimeout(() => { this.type($el, text, position + 1); }, 150)
      }
    }
    else {
      setTimeout(() => { this.erase($el, text, text.length); }, 400)
    }
  }
  
  erase(this: any, $el:any, text:string, position:number){
    if (position >= 0) {
      $el.innerHTML = (text.substring(0,position) + '_');
      setTimeout(() => { this.erase($el, text, position - 1); }, 150)
    } else {
      if(this.rolesPointer < this.roles.length - 1){
        this.rolesPointer += 1;
        setTimeout(() => { this.type($el, this.roles[this.rolesPointer], 0); }, 400)
      }else{
        this.rolesPointer = 0;
        setTimeout(() => { this.type($el, this.roles[this.rolesPointer], 0); }, 400)
      }      
    }
  }
}

function generateRandomParticles(numBalls: number, colors:string[], isMobilePhone:boolean) {
  const balls = [];

    //create partices
    for (let i = 0; i < numBalls; i++) {
      let ballPositionL = isMobilePhone ? Math.floor(Math.random() * 100)/1.1 : Math.floor(Math.random() * 100);
      let ballPositionT = isMobilePhone ? Math.floor(Math.random() * 100)/1.1 : Math.floor(Math.random() * 100);
      let ball = document.createElement("div");
      ball.classList.add("ball");
      ball.style.background = colors[Math.floor(Math.random() * colors.length)];
      ball.style.left = `${ballPositionL}vw`;
      ball.style.top = `${ballPositionT}vh`;
      ball.style.transform = `scale(${Math.random()*1.2})`;
      ball.style.width = `${Math.random()*2}em`;
      ball.style.height = ball.style.width;
      ball.style.position = `absolute`;
      ball.style.borderRadius = `100%`;
      ball.style.opacity = `0.7`;
      balls.push(ball);
      var landing_page = document.getElementById("landing_page");
      landing_page?.append(ball);
      if(landing_page){
        landing_page.style.overflow = 'hidden';
      }
    }

    // animation
    balls.forEach((el, i, ra) => {
      let toX = Math.random() * (i % 2 === 0 ? -11 : 11);
      let toY = Math.random() * 12;
      let duration = isMobilePhone ? 10000 : 20000;

      let to = {
        x: toX,
        y: toY
      };

      let anim = el.animate(
        [
          { transform: "translate(0, 0)" },
          { transform: `translate(${to.x}vw, ${to.y}vh)` }
        ],
        {
          duration: (Math.random() + 1) * duration,
          direction: "alternate",
          fill: "both",
          iterations: Infinity,
          easing: "ease-in-out"
        }
      );
    });
}




