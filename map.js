document.addEventListener("DOMContentLoaded", function () {
    runProgram();
  });
  
  async function runProgram() {
    // load svg
    const rawSvg = await fetch("assets/cemetery.svg");
    const svg = await rawSvg.text();
    document.querySelector("#map").innerHTML = svg;
  
    const pinsGroup = document.querySelector("#map #pins");
  
    // Popover-element + indholdselementer
    const popover = document.querySelector("#pininfo");
    const pinTitle = document.querySelector("#pinTitle");
    const pinText = document.querySelector("#pinText");
  
    // Data til hver pin
    const pinData = {
      entry:  { title: "Indgang",  text: "Start din rute her" },
      emilie: { title: "Emilie Sannoms gravsted", text: "Her ligger Emilie Sannom" },
      exit:   { title: "Udgang",   text: "Tak for besøget! Håber vi ses igen" },
      relax:  { title: "Tag en pause",  text: "Et roligt område hvor man kan tage sig et hvil i de smukke omgivelser" }
    };
  
    pinsGroup.addEventListener("click", clicked);
  
    function clicked(evt) {
      // Find den <g> (entry/emilie/exit/relax) som blev klikket på
      const pinGroup = evt.target.closest("g[id]");
      if (!pinGroup) return;
  
      const selectedId = pinGroup.id;
  
      // Find den røde pin-form (første path i gruppen)
      const pinShape = pinGroup.querySelector("path:first-child");
      if (!pinShape) return;
  
      // 1) NULSTIL: gør alle pins røde igen
      document.querySelectorAll("#map #pins g[id] path:first-child").forEach((p) => {
        p.setAttribute("fill", "#fd4350");
      });
  
      // 2) Gør den valgte pin orange
      pinShape.setAttribute("fill", "#FF9E00");
  
      // 3) Opdater popover-indhold ud fra id
      const info = pinData[selectedId];
      if (info) {
        pinTitle.textContent = info.title;
        pinText.textContent = info.text;
      } else {
        pinTitle.textContent = selectedId;
        pinText.textContent = "Ingen info fundet til denne pin.";
      }
  
      // 4) Vis popover (åbner den altid)
      popover.showPopover();
    }
  }