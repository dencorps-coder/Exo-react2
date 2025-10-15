import React from 'react'
import PageTemplate from '../../components/PageTemplate'
import Carte from '../../components/Carte'
import '../../App.css'

// Ce composant crée la PAGE E
function PagesE() {
    // On définit toutes les cartes qu'on veut afficher
    const cartes = [
        // CARTE 1 : 3 formes BLEUES
        [
            { type: 'cercle', couleur: 'bleu', taille: '100px' },
            { type: 'carre', couleur: 'bleu', taille: '100px' },
            { type: 'triangle', couleur: 'bleu', taille: '100px' }
        ],
        // CARTE 2 : Mélange de TOUTES les couleurs (orange, rouge, vert)
        [
            { type: 'carre', couleur: 'orange', taille: '100px' },
            { type: 'cercle', couleur: 'rouge', taille: '100px' },
            { type: 'triangle', couleur: 'vert', taille: '100px' }
        ],
        // CARTE 3 : Avec formes imbriquées complexes (une forme dans une autre)
        [
            { type: 'triangle', couleur: 'bleu', taille: '100px', formeInterieure: { type: 'carre', couleur: 'orange' } },
            { type: 'carre', couleur: 'rouge', taille: '100px', formeInterieure: { type: 'cercle', couleur: 'vert' } },
            { type: 'cercle', couleur: 'orange', taille: '100px', formeInterieure: { type: 'triangle', couleur: 'bleu' } }
        ]
    ]

    return (
        // On utilise PageTemplate pour la structure de la page
        <PageTemplate title="Page E" description="Cartes avec toutes les couleurs">
            <div className="cartes-container">
                {/* On parcourt toutes les cartes et on les affiche */}
                {cartes.map((formes, index) => (
                    <Carte key={index} formes={formes} />
                ))}
            </div>
        </PageTemplate>
    )
}

export default PagesE
