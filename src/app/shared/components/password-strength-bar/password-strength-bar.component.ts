import { Component, Input, OnChanges, OnInit, Output, SimpleChange } from '@angular/core';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-password-strength-bar',
  templateUrl: './password-strength-bar.component.html',
  styleUrls: ['./password-strength-bar.component.scss'],
})
export class PassowordStrengthBarComponent implements OnChanges {

  @Output() passwordScore = new Subject<
    //   {
    //     digits: boolean;
    //     lower: boolean;
    //     upper: boolean;
    //     nonWords: boolean;
    //     special: boolean;
    // }
    any
  >();

  @Input() passwordToCheck!: string;
  bar0!: string;
  bar1!: string;
  bar2!: string;
  bar3!: string;
  bar4!: string;

  private colors = ['#F00', '#F90', '#FF0', '#9F0', '#0F0'];


  private measureStrength(pass: string): number {
    let score = 0;
    if (pass.length >= 8) {

      score = 5; //length

      // award every unique letter until 5 repetitions
      const letters: { [key: string]: number } = {};
      // for (let i = 0; i < pass.length; i++) {
      //   // An yparxei tote prosithetai. Diladi an einai 2 forew tha ginei 2 ara 5/2, and yparxei 3 forew tha ginei 3 ara 5/3
      //   // an den yparxei tote einai 1 ara 5/1
      //   letters[pass[i]] = (letters[pass[i]] || 0) + 1;
      //   score += 3.5 / (letters[pass[i]] >= 3 ? 8.5 : letters[pass[i]]);
      // }

      for (const pa of pass) {
        // An yparxei tote prosithetai. Diladi an einai 2 forew tha ginei 2 ara 5/2, and yparxei 3 forew tha ginei 3 ara 5/3
        // an den yparxei tote einai 1 ara 5/1
        letters[pa] = (letters[pa] || 0) + 1;
        score += 3.5 / (letters[pa] >= 3 ? 8.5 : letters[pa]);
      }

      const digits = /\d/.test(pass);
      const lower = /[a-z]/.test(pass);
      const upper = /[A-Z]/.test(pass);
      const nonWords = /\W/.test(pass);
      const special = /[!@#$%^&*(),.?":{}|<>]/.test(pass);
      const hasNotOnlyChars = !((lower || upper) && !digits && !upper && !nonWords && !special);
      // bonus points for mixing it up
      const variations = {
        digits,
        // lower: lower,
        // upper: upper,
        nonWords,
        special,
        hasNotOnlyChars,
        hasNotOnlyDigits: !(/^[0-9]+$/.test(pass)),
        atLeastOnFromAll: /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/.test(pass)

      };
      console.log(variations);

      let variationCount = 0;
      for (const check in variations) {
        if (check) {
          variationCount += (variations[check as keyof typeof variations]) ? 1 : 0;
        }

      }
      score += (variationCount - 1) * 10;
      //

    }
    return Math.trunc(score);
  }

  private getColor(score: number) {
    let idx = 0;
    if (score > 90) {
      idx = 4;
    } else if (score > 70) {
      idx = 3;
    } else if (score >= 40) {
      idx = 2;
    } else if (score >= 20) {
      idx = 1;
    }
    return {
      idx: idx + 1,
      col: this.colors[idx]
    };
  }

  ngOnChanges(changes: { [propName: string]: SimpleChange }): void {
    const password = changes.passwordToCheck?.currentValue;

    this.setBarColors(5, '#DDD');
    if (password) {
      const score = this.measureStrength(password);
      const c = this.getColor(score);
      this.setBarColors(c.idx, c.col);

    }
  }

  private setBarColors(count: number, color: string) {
    for (let n = 0; n < count; n++) {
      switch (n) {
        case 0:
          this.bar0 = color;
          break;
        case 1:
          this.bar1 = color;
          break;
        case 2:
          this.bar2 = color;
          break;
        case 3:
          this.bar3 = color;
          break;
        case 4:
          this.bar4 = color;
          break;

        default:
          break;
      }
      // this['bar' + _n] = color;
    }
  }
}
