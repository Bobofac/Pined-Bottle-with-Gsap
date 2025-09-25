function pinAndAnimate({ trigger, endTrigger, pin, animations, headerOffset = 0 }) {
  // Pin l'élément et anime les cibles
  gsap.registerPlugin(ScrollTrigger);

  // Créer le ScrollTrigger pour le pin
  ScrollTrigger.create({
    trigger: trigger,
    endTrigger: endTrigger,
    start: `top+=${headerOffset} top`,
    end: "bottom top",
    pin: pin,
    pinSpacing: false
  });

  // Appliquer les animations
  animations.forEach(anim => {
    gsap.to(anim.target, {
      ...anim.vars,
      scrollTrigger: {
        trigger: trigger,
        start: `top+=${headerOffset} top`,
        end: "bottom top",
        scrub: true
      }
    });
  });
}

// Exemple d'utilisation : la bouteille bouge de section 1 à section 2
pinAndAnimate({
  trigger: ".section1",
  endTrigger: ".section3",
  pin: ".bottle",
  animations: [
    { target: ".bottle", vars: { y: 100, rotation: 15, opacity: 1 } }
  ],
  headerOffset: 50
});