import React from 'react'

// Ce composant crée un CERCLE
// Il reçoit 3 props (informations) :
// - couleur : la couleur du cercle (orange, rouge, bleu, vert)
// - taille : la taille du cercle (ex: "100px")
// - formeInterieure : une petite forme à l'intérieur (optionnel)
function Cercle({ couleur, taille, formeInterieure }) {
    return (
        <div 
            // On crée un div avec la classe CSS correspondant à la couleur
            className={`cercle cercle-${couleur}`} 
            // On applique la taille avec du style inline
            style={{ width: taille, height: taille }}
        >
            {/* Si on a une forme intérieure, on l'affiche */}
            {formeInterieure && (
                <div className={`forme-interieure ${formeInterieure.type} ${formeInterieure.couleur}`}></div>
            )}
        </div>
    )
}

export default Cercle

