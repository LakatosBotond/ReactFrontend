10.:
Vizsgáld meg a hibás megoldást:

let counter = 0;

function StudentCard({ name }) {

counter++;

return <div><h2>{name}</h2><p>Sorszám: {counter}</p></div>;

}

VÁLASZ:
Renderelés után megváltoztatja a változót, és ujrarendereléskor a counterhez hozzáad egyet

átalakitás:

function StudentCard({ name, counter }) {

return <div><h2>{name}</h2><p>Sorszám: {counter}</p></div>;

}

length filter és map metódusok nem változtatják az eredeti tömböt csak kiolvassák és
megjelenitik az adatokat.



11:
gyökérkomponens: App
ki listázza a tanulókat: StudentList
egy tanulót megjelenít: StudentCard
Skillbadge miert kell: Önálló, ismétlödő eem, egy helyen módositható és kártya átláthatóbb miatta
ujrahasznosithato: StudentCard, ProjectCard, SkillBadge,Header, Navigation, Footer
propok útja: Student.js -> app -> studentlist -> studentCard -> SkillBadge