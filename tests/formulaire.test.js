import { Selector } from 'testcafe';

fixture('Test du formulaire de saisie de nom')
    .page('http://localhost:8000/index.php');

test('Saisir un nom et vérifier son affichage en majuscules sur la seconde page', async t => {
    const inputNom = Selector('#nom');
    const boutonEnregistrer = Selector('#enregistrer');
    const resultatNom = Selector('#resultat-nom');

    await t
        .typeText(inputNom, 'theotime')
        .click(boutonEnregistrer)
        .expect(resultatNom.innerText).eql('THEOTIME');
});