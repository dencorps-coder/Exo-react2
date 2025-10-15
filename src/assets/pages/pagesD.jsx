import React from 'react'
import PageTemplate from '../../components/PageTemplate'
import Carte from '../../components/Carte'
import '../../App.css'

// Ce composant crée la PAGE D
function PagesD() {
    // On définit toutes les cartes qu'on veut afficher
    const cartes = [
        // CARTE 1 : 3 formes ORANGE
        [
            { type: 'carre', couleur: 'orange', taille: '100px' },
            { type: 'cercle', couleur: 'orange', taille: '100px' },
            { type: 'triangle', couleur: 'orange', taille: '100px' }
        ],
        // CARTE 2 : 3 formes ROUGES
        [
            { type: 'triangle', couleur: 'rouge', taille: '100px' },
            { type: 'carre', couleur: 'rouge', taille: '100px' },
            { type: 'cercle', couleur: 'rouge', taille: '100px' }
        ],
        // CARTE 3 : Mélange avec formes imbriquées
        [
            { type: 'carre', couleur: 'bleu', taille: '100px', formeInterieure: { type: 'cercle', couleur: 'rouge' } },
            { type: 'triangle', couleur: 'orange', taille: '100px', formeInterieure: { type: 'carre', couleur: 'vert' } },
            { type: 'cercle', couleur: 'vert', taille: '100px', formeInterieure: { type: 'triangle', couleur: 'bleu' } }
        ]
    ]

    return (
        // On utilise PageTemplate pour la structure de la page
        <PageTemplate title="Page D" description="Cartes avec formes orange et rouges">
            <div className="cartes-container">
                {/* On parcourt toutes les cartes et on les affiche */}
                {cartes.map((formes, index) => (
                    <Carte key={index} formes={formes} />
                ))}
            </div>
        </PageTemplate>
    )
}

export default PagesD
