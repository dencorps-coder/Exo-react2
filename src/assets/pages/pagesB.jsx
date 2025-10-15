import React from 'react'
import PageTemplate from '../../components/PageTemplate'
import Carte from '../../components/Carte'
import '../../App.css'

// Ce composant crée la PAGE B
function PagesB() {
    // On définit toutes les cartes qu'on veut afficher
    const cartes = [
        // CARTE 1 : 3 formes BLEUES
        [
            { type: 'carre', couleur: 'bleu', taille: '100px' },
            { type: 'cercle', couleur: 'bleu', taille: '100px' },
            { type: 'triangle', couleur: 'bleu', taille: '100px' }
        ],
        // CARTE 2 : 3 formes ROUGES
        [
            { type: 'carre', couleur: 'rouge', taille: '100px' },
            { type: 'cercle', couleur: 'rouge', taille: '100px' },
            { type: 'triangle', couleur: 'rouge', taille: '100px' }
        ],
        // CARTE 3 : Mélange avec formes intérieures
        [
            { type: 'carre', couleur: 'vert', taille: '100px', formeInterieure: { type: 'triangle', couleur: 'rouge' } },
            { type: 'cercle', couleur: 'orange', taille: '100px', formeInterieure: { type: 'carre', couleur: 'bleu' } },
            { type: 'triangle', couleur: 'bleu', taille: '100px' }
        ]
    ]

    return (
        // On utilise PageTemplate pour la structure de la page
        <PageTemplate title="Page B" description="Cartes avec formes bleues et rouges">
            <div className="cartes-container">
                {/* On parcourt toutes les cartes et on les affiche */}
                {cartes.map((formes, index) => (
                    <Carte key={index} formes={formes} />
                ))}
            </div>
        </PageTemplate>
    )
}

export default PagesB
