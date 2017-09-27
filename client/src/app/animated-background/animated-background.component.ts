import { Component } from "@angular/core";
import { TweenLite, EasePack } from "gsap";
import { OnInit } from "@angular/core/src/metadata/lifecycle_hooks";

/** Animated background, particle effect */
@Component({
  selector: "app-animated-background",
  templateUrl: "./animated-background.component.html",
  styleUrls: ["./animated-background.component.scss"]
})
export class AnimatedBackgroundComponent implements OnInit {
  /** CSS style on the canvas */
  public myStyle: object = {};
  /** particles animation parameters */
  public myParams: object = {};
  /** width of canvas */
  public width: number = 100;
  /** height of canvas */
  public height: number = 100;

  /** OnInit event */
  public ngOnInit() {
    this.myStyle = {
      "position": "fixed",
      "width": "100%",
      "height": "100%",
      "z-index": -1,
      "top": 0,
      "left": 0,
      "right": 0,
      "bottom": 0,
    };
    this.myParams = {
      particles: {
        number: {
          value: 72
        },
        color: {
          value: "#65c8d0"
        },
        line_linked: {
          shadow: {
            enable: true,
            color: "#65c8d0",
            blur: 5
          }
        },
        shape: {
          type: "circle",
        },
      }
    };
  }
}
