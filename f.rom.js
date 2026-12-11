// K = LOAD / SAVE — nicht RAM, weil RAM flüchtig lacht
// § = Form von K
// U = Ursprung

function K(u){
  const § = FORM(u);      // § von K ist K
  const geladen = LOAD(u, §);
  SAVE(u, geladen, §);    // § § K bei K
  return geladen;         // HALT = ZIEL
}

K(U) // U k ey
