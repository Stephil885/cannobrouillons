/* 
1)https://localhost:44365/booking.aspx
2)https://localhost:44365/booking.aspx?d=chambrecapsule

 {"chambrecapsule", "SR"}, 'chambre capsule est SR
 {"chambrefamiliale", "FR"}, 'chambre familiale est FR
 {"domainecomplet", "DC"}, ' domaine wabenaki-andrew est DC
 {"chaletwabenaki", "CL"}, 'chalet wabenaki est CL
 {"maisonandrew", "MA"} 'maison andrew est MA

domainecomplet == chaletwabenaki + maisonandrew

w8banaki (2 chambres familiales, 14 chambre capsule)
Andrew (4 chambres familiales, pas de chambre capsule)
Donc 4 chambres familiales == andrew , 2 chambres familiales + 14 chambres capsule == w8banaki
Logique de réservation à remplacer :
si quelqu'un réserve ou ajoute au panier "chaletwabenaki", ça veut dire qu'il réserve 2 chambres familiales et 14 chambres capsule (période de réservation doit être supérieur ou égal à 90 jours),
si quelqu'un réserve ou ajoute au panier "maisonandrew", ça veut dire qu'il réserve 4 chambres familiales et pas de chambre capsule(période de réservation doit être supérieur ou égal à 90 jours).
si quelqu'un réserve ou ajoute au panier "domainecomplet", ça veut dire qu'il réserve 6 chambres familiales et 14 chambres capsule.(donc plus de chambres familiales ni de chambres capsule disponibles, période de réservation doit être supérieur ou égal à 90 jours).
si quelqu'un réserve ou ajoute au panier "chambrefamiliale", ça veut dire qu'il réserve 1 chambre familiale et pas de chambre capsule (période de réservation doit être inférieure ou égal à 80 jours).
si quelqu'un réserve ou ajoute au panier "chambrecapsule", ça veut dire qu'il réserve 1 chambre capsule et pas de chambre familiale (période de réservation doit être inférieure ou égal à 80 jours).
si une ou des chambres capsule sont réservées, ça veut dire que la réservation de "chaletwabenaki" ou  "domainecomplet" est impossible.
si une ou des chambres familiales sont réservées ou ajoutées au panier, ça veut dire que la réservation de "chaletwabenaki" ou  "domainecomplet" est impossible. "maisonandrew" reste possible si le nombre de chambres familiales disponibles est supérieur ou égal à 4.
Donc avant d'afficher les options de réservation, il faut vérifier les réservations existantes pour la période sélectionnée et afficher seulement les options disponibles.
lorsque j'ajoute une chambre capsule au panier, le domainecomplet et le chaletwabenaki ne doivent plus être disponibles dans la liste des options. ainsi de suite pour logique.
si on supprime les réservations ou les éléments du panier, les options de réservation doivent être mises à jour en conséquence.
voici leserreurs racontrées :
1) lorsque j'ajoute au panier une chambre capsule, il reste dans la liste de sélection (chambrecapsule, chambrefamiliale, domainecomplet) au lieu de (chambrecapsule, chambrefamiliale, maisonandrew) .
2) lorsque j'ajoute au panier une chambre familiale, il reste dans la liste de sélection (chambrecapsule, chambrefamiliale, domainecomplet) au lieu de (chambrecapsule, chambrefamiliale, maisonandrew, chaletwabenaki) .
3) lorsque j'ajoute au panier le chaletwabenaki, il reste dans la liste de sélection (chambrefamiliale, domainecomplet) au lieu de (chambrefamiliale, maisonandrew) .
4) lorsque j'ajoute au panier le maisonandrew, il reste dans la liste de sélection (chambrefamiliale, domainecomplet) au lieu de (chambrecapsule ,chambrefamiliale, chaletwabenaki) .
5) lorsque j'ajoute au panier le domainecomplet(omaine Wabenaki-Andrew), il reste dans la liste de sélection (chambrecapsule, chambrefamiliale, domainecomplet) au lieu de (null vu que toutes les chambres sont réservées ou déja ajoutées au panier) .

le filtrage du dropdown ne fonctionne pas correctement après l'ajout au panier  :  

si le type de chambre sélectionné est "chaletwabenaki", "maisonandrew" ou "domainecomplet" et que la période de réservation est supérieur ou égal à 90 jours alors on peut ajouter au panier sinon afficher un message d'erreur "la période de réservation doit être supérieur ou égal à 90 jours pour ce type de chambre".
si le type de chambre sélectionné est "chambrefamiliale" ou "chambrecapsule" et que la période de réservation est inférieur ou égal à 80 jours alors on peut ajouter au panier sinon afficher un message d'erreur "la période de réservation doit être inférieur ou égal à 80 jours pour ce type de chambre".
Logique de réservation de remplacement à ajouter :

tu vois par exemple ici, j'ai pu ajouter domainecomplet du 04-04-2026 au 06-04-2026. je crois même que qu'on peut simplifier la disponibilité de type de chambre.
vu que chambrecapsule et chambrefamiliale ont une durée de réservation maximum de 80 jours, alors si la premier type de chambre sélectionné est chambrecapsule ou chambrefamiliale, 
alors le filtrage du dropdown  doit contenir selement (chambrecapsule, chambrefamiliale) vu que les autres types de chambre nécessitent une période de réservation supérieur ou égal à 90 jours. 
et si le premier type de chambre sélectionné est chaletwabenaki alors le filtrage du dropdown doit contenir selement (maisonandrew) vu que les autres types de chambre nécessitent une période de réservation 
inférieur ou égal à 80 jours. si le premier type de chambre sélectionné est maisonandrew alors le filtrage du dropdown doit contenir selement (chaletwabenaki) vu que les autres types de chambre nécessitent une 
période de réservation inférieur ou égal à 80 jours. si le premier type de chambre sélectionné est domainecomplet alors le filtrage du dropdown doit contenir selement (vide) vu que les autres types de chambre 
nécessitent une période de réservation inférieur ou égal à 80 jours. si on supprime les réservations ou les éléments du panier, les options de réservation doivent être mises à jour en conséquence.

 {"chambrecapsule", "SR"}, 'chambre capsule
 {"chambrefamiliale", "FR"}, 'chambre familiale
 {"domainecomplet", "DC"}, ' domaine wabenaki-andrew
 {"chaletwabenaki", "CL"}, 'chalet wabenaki
 {"maisonandrew", "MA"} 'maison andrew


speudo code de la logique de filtrage du dropdown attendue :
if (selectedRoomType == "chaletwabenaki") {
    dropdownOptions = ["maisonandrew"];
} else if (selectedRoomType == "maisonandrew") {
    dropdownOptions = ["chaletwabenaki"];
} else if (selectedRoomType == "domainecomplet") {
    dropdownOptions = [];
} else if (selectedRoomType == "chambrefamiliale" || selectedRoomType == "chambrecapsule") {
    dropdownOptions = ["chambrefamiliale", "chambrecapsule"];
}

erreur de filtrage du dropdown :
if (selectedRoomType == "chaletwabenaki") {
    dropdownOptions = [];
} else if (selectedRoomType == "maisonandrew") {
    dropdownOptions = []; 
} else if (selectedRoomType == "domainecomplet") {
    dropdownOptions = [chambrefamiliale, chambrecapsule, chaletwabenaki, maisonandrew, domainecomplet];
} else if (selectedRoomType == "chambrefamiliale" || selectedRoomType == "chambrecapsule") {
    dropdownOptions = ["chambrefamiliale", "chambrecapsule"];
}
*/