import React from 'react'
import PageTemplate from '../../components/PageTemplate'
import Carte from '../../components/Carte'
import '../../App.css'

// Ce composant crée la PAGE C
function PagesC() {
    // On définit toutes les cartes qu'on veut afficher
    const cartes = [
        // CARTE 1 : 3 formes VERTES
        [
            { type: 'carre', couleur: 'vert', taille: '100px' },
            { type: 'cercle', couleur: 'vert', taille: '100px' },
            { type: 'triangle', couleur: 'vert', taille: '100px' }
        ],
        // CARTE 2 : Mélange de couleurs (triangle rouge, carré bleu, cercle orange)
        [
            { type: 'triangle', couleur: 'rouge', taille: '100px' },
            { type: 'carre', couleur: 'bleu', taille: '100px' },
            { type: 'cercle', couleur: 'orange', taille: '100px' }
        ],
        // CARTE 3 : Avec formes imbriquées (une forme dans une autre)
        [
            { type: 'cercle', couleur: 'rouge', taille: '100px', formeInterieure: { type: 'carre', couleur: 'vert' } },
            { type: 'triangle', couleur: 'vert', taille: '100px', formeInterieure: { type: 'cercle', couleur: 'orange' } },
            { type: 'carre', couleur: 'bleu', taille: '100px', formeInterieure: { type: 'triangle', couleur: 'rouge' } }
        ]
    ]

    return (
        // On utilise PageTemplate pour la structure de la page
        <PageTemplate title="Page C" description="Cartes avec formes vertes et mélanges">
            <div className="cartes-container">
                {/* On parcourt toutes les cartes et on les affiche */}
                {cartes.map((formes, index) => (
                    <Carte key={index} formes={formes} />
                ))}
            </div>
        </PageTemplate>
    )
}

export default PagesC
