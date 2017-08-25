import {trigger, animate, style, group, animateChild, query, stagger, transition} from "@angular/animations";

const staggerTime = 400;

export const routerTransition = trigger("routerTransition", [
  transition("* <=> *", [
    /* order */
    /* 1 */ query(":enter, :leave", style({ position: "fixed", width: "100%"})
      , { optional: true }),
    /* 2 */ group([  // block executes in parallel
      query(":enter", [
        animate("0.5s cubic-bezier(.75,-0.48,.26,1.52)", style({
          opacity: 1
        }))
      ], { optional: true }),
      query(":leave", stagger(staggerTime, [
        animate("0.5s cubic-bezier(.75,-0.48,.26,1.52)", style({
          opacity: 0
        })),
      ])),
    ])
  ])
]);
