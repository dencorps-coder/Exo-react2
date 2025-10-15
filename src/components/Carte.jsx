import React from 'react'

// On importe les composants de formes pour pouvoir les utiliser
import Carre from './Carre'
import Cercle from './Cercle'
import Triangle from './Triangle'

// Ce composant crée une CARTE (une boîte) qui contient plusieurs formes
// Il reçoit 1 prop : formes (un tableau contenant toutes les formes à afficher)
function Carte({ formes }) {
    return (
        <div className="carte">
            {/* On parcourt toutes les formes avec map */}
            {formes.map((forme, index) => (
                <div key={index} className="forme-container">
                    {/* Si la forme est un carré, on affiche le composant Carre */}
                    {forme.type === 'carre' && (
                        <Carre 
                            couleur={forme.couleur} 
                            taille={forme.taille}
                            formeInterieure={forme.formeInterieure}
                        />
                    )}
                    {/* Si la forme est un cercle, on affiche le composant Cercle */}
                    {forme.type === 'cercle' && (
                        <Cercle 
                            couleur={forme.couleur} 
                            taille={forme.taille}
                            formeInterieure={forme.formeInterieure}
                        />
                    )}
                    {/* Si la forme est un triangle, on affiche le composant Triangle */}
                    {forme.type === 'triangle' && (
                        <Triangle 
                            couleur={forme.couleur} 
                            taille={forme.taille}
                            formeInterieure={forme.formeInterieure}
                        />
                    )}
                </div>
            ))}
        </div>
    )
}

export default Carte

