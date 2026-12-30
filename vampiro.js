'use strict';
// Ficha ampliada. Imágenes obtenidas de archivos de Wikimedia Commons; no son generadas.
const dossiers = {
  88: {
    subtitle:'Del muerto inquieto al señor de la noche',
    intro:'Durante siglos, en aldeas de Europa se atribuyó a los muertos inquietos la enfermedad y la desgracia de los vivos. Mucho antes de que Drácula vistiera capa, el vampiro era una explicación sobrenatural del miedo a la muerte. Su evolución desde la tradición oral hasta la literatura y el cine convirtió al antiguo cadáver que regresaba en uno de los grandes personajes del terror.',
    gallery:[
      {file:'orlok.jpg',title:'El conde Orlok',date:'1922',type:'Cine',credit:'Max Schreck · Nosferatu, F. W. Murnau',license:'Dominio público',desc:'El vampiro del cine mudo: aspecto inquietante, uñas largas, rostro pálido y orejas puntiagudas. Es un personaje de ficción, no un retrato histórico de un vampiro.',url:'https://commons.wikimedia.org/wiki/File:Max_Schreck_as_Count_Orlok_in_Nosferatu_%E2%80%93_Eine_Symphonie_des_Grauens_(1922).jpg'},
      {file:'carmilla.jpg',title:'Carmilla y Laura',date:'1872',type:'Ilustración',credit:'David Henry Friston · The Dark Blue',license:'Dominio público',desc:'Grabado publicado con la novela de Sheridan Le Fanu. Una muestra del vampiro gótico anterior a Drácula.',url:'https://commons.wikimedia.org/wiki/File:Friston,_Carmilla_(Laura_in_bed).jpg'},
      {file:'vlad.jpg',title:'Vlad III de Valaquia',date:'1902',type:'Grabado histórico',credit:'Autor desconocido · History of the World, ed. H. F. Helmolt',license:'Dominio público',desc:'Reproducción en grabado a partir del retrato de Ambras del gobernante histórico cuyo nombre se relaciona con el de Drácula. No demuestra ninguna condición sobrenatural.',url:'https://commons.wikimedia.org/wiki/File:Vlad_tepes.jpg'},
      {file:'polidori.png',title:'The Vampyre',date:'1819',type:'Documento',credit:'John William Polidori · Houghton Library, Harvard',license:'Dominio público',desc:'Portada de una edición de la obra que dio forma al vampiro aristocrático de la ficción moderna.',url:'https://commons.wikimedia.org/wiki/File:Houghton_EC8.P7598.819va_(A)_-_Vampyre,_1819.jpg'},
      {file:'dracula.png',title:'Dracula · primera edición',date:'1897',type:'Documento',credit:'Bram Stoker · British Library Board',license:'Dominio público',desc:'La cubierta amarilla de la primera edición de la novela que reunió y transformó muchos motivos anteriores.',url:'https://commons.wikimedia.org/wiki/File:Dracula-First-Edition-1897.jpg'},
      {file:'mercy.jpg',title:'Lápida de Mercy Brown',date:'Foto de 2007',type:'Fotografía',credit:'Cbarry123 · Wikimedia Commons',license:'Dominio público según la ficha de Commons',desc:'La tumba de Mercy Lena Brown en Rhode Island. Es el memorial de una persona fallecida, no evidencia de vampirismo.',url:'https://commons.wikimedia.org/wiki/File:MercyBrownGravestone.jpg'},
      {file:'munch.jpg',title:'Vampiro',date:'1893',type:'Pintura',credit:'Edvard Munch · Munchmuseet',license:'Dominio público',desc:'Una interpretación artística relacionada con la intimidad, la vulnerabilidad y la angustia. No representa una criatura observada.',url:'https://commons.wikimedia.org/wiki/File:Edvard_Munch_-_Vampire_(1893),_Munchmuseet.jpg'},
      {file:'nosferatu.jpg',title:'Orlok en el umbral',date:'1922',type:'Fotograma',credit:'F. W. Murnau · Nosferatu',license:'Dominio público',desc:'Otro fotograma de la película alemana, recortado en la fuente para destacar la figura del conde.',url:'https://commons.wikimedia.org/wiki/File:Nosferatu_(1922)_-_Count_Orlok_Standing_In_A_Wooden_Doorway_(Greyscale)_(cropped_01).png'}
    ],
    sources:[
      ['Erik Butler · Cambridge University Press, historia del vampiro centroeuropeo','https://www.cambridge.org/core/books/abs/metamorphoses-of-the-vampire-in-literature-and-film/vampire-country-borders-of-culture-and-power-in-central-europe/448526EC12F36C6B627FD63205F4428C'],
      ['Vienna.info · Los debates sobre vampirismo en el siglo XVIII','https://www.wien.info/en/vampires/vienna-vampire-stories-1089916'],
      ['Museo Etnográfico de Moldavia · Mitos de Oltenia, trabajo de campo (PDF)','https://biblioteca-digitala.ro/reviste/AMEM/13-Anuarul-Muzeului-Etnografic-al-Moldovei-XIII-2013.pdf#page=92'],
      ['Universidad de Edimburgo · El muerto inquieto en Grecia (PDF)','https://era.ed.ac.uk/server/api/core/bitstreams/7f3e752b-1dc5-4d78-a8e9-44ed4053a457/content#page=165'],
      ['Smithsonian Magazine · El pánico vampírico de Nueva Inglaterra','https://www.smithsonianmag.com/history/the-great-new-england-vampire-panic-36482878/'],
      ['English Heritage · Cómo llegó Drácula a Whitby','https://www.english-heritage.org.uk/visit/places/whitby-abbey/history-and-stories/dracula/'],
      ['Edinburgh University Press · Debate sobre la conexión Vlad–Drácula (PDF)','https://edinburghuniversitypress.com/pub/media/ebooks/9781399500579.pdf#page=184'],
      ['John Polidori · The Vampyre, texto íntegro en inglés','https://www.gutenberg.org/ebooks/6087'],
      ['Sheridan Le Fanu · Carmilla, texto íntegro en inglés','https://www.gutenberg.org/ebooks/10007'],
      ['Bram Stoker · Dracula, texto íntegro en inglés','https://www.gutenberg.org/ebooks/345'],
      ['Library of Congress · Drácula (1931) y su influencia cinematográfica','https://blogs.loc.gov/now-see-hear/2018/11/reading-the-film-registry-dracula-1931/'],
      ['University of Southern California · Jiangshi','https://folklore.usc.edu/%E5%83%B5%E5%B0%B8-jiang-shi/'],
      ['PBS Monstrum · El adze de África occidental','https://www.pbs.org/video/adze-the-shapeshifting-firefly-from-west-africa-baxtto/'],
      ['Varney the Vampyre · texto íntegro en inglés','https://www.gutenberg.org/ebooks/14833'],
      ['Penguin Random House · Interview with the Vampire (1976)','https://www.penguinrandomhouse.com/books/153679/interview-with-the-vampire-by-anne-rice/9780307575852/']
    ]
  }
};
const vampSections=[['origen','Origen e historia'],['galeria','Galería'],['tipos','Tipos y variantes'],['rasgos','Poderes y debilidades'],['relatos','Casos y relatos'],['famosos','Vampiros célebres'],['fuentes-v','Fuentes']];
const vRef=(d,...ids)=>'<span class="dossier-refs">'+ids.map(i=>'<a href="'+esc(d.sources[i-1][1])+'" target="_blank" rel="noopener noreferrer" aria-label="Fuente '+i+'">['+i+']</a>').join(' ')+'</span>';
const vampFigure=(d,i)=>{const a=d.gallery[i];return '<figure class="vamp-inline"><a href="'+esc(a.url)+'" target="_blank" rel="noopener noreferrer"><img src="img/vampiro/'+esc(a.file)+'" alt="'+esc(a.title)+'" loading="lazy" decoding="async"></a><figcaption>'+esc(a.title)+' · '+esc(a.date)+'<br><a href="'+esc(a.url)+'" target="_blank" rel="noopener noreferrer">'+esc(a.credit)+' ↗</a></figcaption></figure>'};
function vampGallery(d,i=0){
  const a=d.gallery[i];
  return '<figure class="vamp-viewer"><a href="img/vampiro/'+esc(a.file)+'" target="_blank" rel="noopener" aria-label="Ver imagen a tamaño completo"><img src="img/vampiro/'+esc(a.file)+'" alt="'+esc(a.title)+'" decoding="async"></a><figcaption><span class="vamp-kicker">'+esc(a.type)+' · '+esc(a.date)+'</span><h4>'+esc(a.title)+'</h4><p>'+esc(a.desc)+'</p><p class="vamp-credit">'+esc(a.credit)+' · '+esc(a.license)+'</p><a href="'+esc(a.url)+'" target="_blank" rel="noopener noreferrer">Ver ficha original y licencia '+icon('external')+'</a></figcaption></figure>'
}
function dossierView(f,d){
  return `<div class="dossier">
    <div class="dossier-hero"><div class="dossier-cover"><img src="img/vampiro/orlok.jpg" alt="Max Schreck como el conde Orlok en Nosferatu (1922)"><div class="dossier-cover-credit">Nosferatu · 1922 · F. W. Murnau</div></div>
      <div class="dossier-heading"><div class="label">Ficha ${String(f.id).padStart(2,'0')} · Folclore y literatura</div><h2 id="name">Vampiro</h2><p class="dossier-subtitle">${d.subtitle}</p><p>${d.intro}</p>
      <dl class="dossier-facts"><div><dt>Origen cultural</dt><dd>Europa oriental y Balcanes</dd></div><div><dt>Naturaleza</dt><dd>Muerto inquieto / no muerto</dd></div><div><dt>Otros nombres</dt><dd>Vampir, upir, strigoi (según tradición)</dd></div><div><dt>Presencia en la cultura</dt><dd>Folclore, literatura gótica y cine</dd></div></dl>
      <div class="dossier-actions">${bookmark(f)}<button data-section="galeria">Ver las ${d.gallery.length} imágenes de archivo ${icon('next')}</button></div></div>
    </div>
    <nav class="dossier-nav" aria-label="Contenido de la ficha">${vampSections.map(([id,n])=>`<button data-section="${id}">${n}</button>`).join('')}</nav>
    <div class="dossier-body">
    <section id="origen"><h3>Origen e historia</h3>
    <p>En muchas tradiciones europeas, ciertos muertos no encontraban descanso. Las historias les atribuían la capacidad de regresar al hogar, provocar pesadillas, debilitar a familiares o llevar enfermedades al pueblo. A diferencia del vampiro pálido y refinado que popularizó el cine, las descripciones del muerto del folclore variaban y podían presentar un cuerpo con aspecto de cadáver. No existía un único aspecto ni una sola manera de convertirse en vampiro. ${vRef(d,1,2)}</p>
    <p>Una de las razones por las que estas creencias se extendieron fue la dificultad de explicar las epidemias. Que varios miembros de una familia enfermaran después de la muerte de otro podía interpretarse como una señal de que el difunto seguía actuando sobre los vivos. Los relatos pasaron de los pueblos a los funcionarios, médicos y periódicos europeos; más tarde, llegaron a los escritores románticos. ${vRef(d,1,5)}</p>
    <ol class="vamp-timeline">
      <li><time>1725–1732</time><div><strong>La controversia balcánica</strong><p>Informes remitidos desde territorios bajo administración de los Habsburgo dieron notoriedad a supuestos vampiros en Serbia. La discusión llegó a círculos médicos y publicaciones europeas. ${vRef(d,1,2)}</p></div></li>
      <li><time>1755</time><div><strong>La reacción de la Ilustración</strong><p>Las autoridades imperiales cuestionaron las explicaciones sobrenaturales y tomaron medidas contra la profanación de sepulturas. ${vRef(d,2)}</p></div></li>
      <li><time>1819</time><div><strong>El vampiro entra en los salones</strong><p>John Polidori presentó a Lord Ruthven, un noble misterioso que transformó la criatura folklórica en un depredador social. ${vRef(d,8)}</p></div></li>
      <li><time>1872</time><div><strong>Carmilla</strong><p>Le Fanu hizo de la intimidad y la fascinación entre dos jóvenes el centro de una historia de terror gótico. ${vRef(d,9)}</p></div></li>
      <li><time>1897</time><div><strong>Drácula</strong><p>Bram Stoker reunió el castillo, la amenaza sobrenatural y los viajeros en un relato contado a través de cartas, diarios y documentos. ${vRef(d,6,10)}</p></div></li>
      <li><time>1922–1931</time><div><strong>El rostro cinematográfico</strong><p>Nosferatu y, después, la adaptación de Tod Browning con Bela Lugosi convirtieron al vampiro en una figura reconocible incluso para quien nunca había leído a Stoker. ${vRef(d,11)}</p></div></li>
      <li><time>1976</time><div><strong>El vampiro como protagonista</strong><p>Anne Rice profundizó en la inmortalidad, el remordimiento y la soledad de los no muertos en Entrevista con el vampiro. ${vRef(d,15)}</p></div></li>
    </ol></section>
    <section id="galeria"><div class="section-title"><h3>Galería de archivo</h3><span>${d.gallery.length} imágenes</span></div><p>Fotogramas, arte, documentos y fotografías auténticas procedentes de colecciones públicas. Las pinturas y el cine son representaciones de ficción, no fotografías de seres sobrenaturales.</p>
    <div id="vamp-gallery-view">${vampGallery(d)}</div>
    <div class="vamp-thumbs" role="group" aria-label="Seleccionar imagen">${d.gallery.map((a,i)=>`<button data-vamp-gallery="${i}" aria-pressed="${i===0}"><img src="img/vampiro/${esc(a.file)}" alt="" loading="lazy"><span>${esc(a.title)}</span><small>${esc(a.date)}</small></button>`).join('')}</div>
    </section>
    <section id="tipos"><h3>Tipos y variantes del vampiro</h3><p>No son especies biológicas ni una clasificación universal. Algunos pertenecen a tradiciones distintas y se comparan por sus semejanzas.</p>
      <div class="vamp-types">
        <div><span class="vamp-kicker">Europa eslava y Balcanes</span><h4>Vampir / upir</h4><p>Nombre asociado a tradiciones de muertos que regresan y perjudican a los vivos. Las versiones locales difieren en su aspecto y forma de actuar; no siempre se describen con los colmillos de la ficción moderna. ${vRef(d,1,2)}</p></div>
        <div><span class="vamp-kicker">Rumanía</span><h4>Strigoi y moroi</h4><p>Los términos se usan en tradiciones rumanas sobre muertos inquietos y entidades que afectan a sus familiares. Su significado cambia según región y testimonio; no equivalen a dos categorías rígidas de vampiros. ${vRef(d,3)}</p></div>
        <div><span class="vamp-kicker">Grecia</span><h4>Vrykolakas</h4><p>El muerto que retorna, asociado al miedo comunitario y a determinadas creencias sobre la muerte. No se caracteriza necesariamente por beber sangre; en diferentes narraciones puede volver a realizar actividades de cuando estaba vivo. ${vRef(d,4)}</p></div>
        <div><span class="vamp-kicker">China</span><h4>Jiangshi</h4><p>Cadáver reanimado que suele aparecer rígido y saltando; en muchas versiones sustrae energía vital. Se le llama a veces vampiro chino, aunque pertenece a otra tradición. ${vRef(d,12)}</p><a href="#jiangshi">Ver ficha del jiangshi →</a></div>
        <div><span class="vamp-kicker">Ghana y Togo</span><h4>Adze</h4><p>En relatos ewe, un espíritu asociado a la brujería que puede adoptar la forma de una pequeña luz o luciérnaga. Compararlo con el vampiro occidental ayuda a reconocer el motivo de la sangre, pero no sustituye su contexto cultural. ${vRef(d,13)}</p><a href="#adze">Ver ficha del adze →</a></div>
        <div><span class="vamp-kicker">Literatura y cine</span><h4>El vampiro aristocrático</h4><p>Un ser elegante que se mezcla entre la sociedad y esconde su condición. Lord Ruthven, Carmilla y Drácula contribuyeron a esta imagen; el personaje atormentado de Anne Rice añade otra lectura del mito. ${vRef(d,8,9,10,15)}</p></div>
      </div>
    </section>
    <section id="rasgos"><h3>Apariencia, poderes y debilidades</h3><p>Los rasgos dependen de la versión: un vampiro folklórico no tiene por qué comportarse como uno cinematográfico. La tabla distingue las convenciones más conocidas.</p>
      <div class="vamp-table-wrap"><table class="vamp-table"><thead><tr><th>Rasgo</th><th>Según la tradición</th><th>Ficción moderna</th></tr></thead><tbody>
      <tr><th>Aspecto</th><td>Cadáver inquieto o muerto que vuelve al hogar.</td><td>Figura humana pálida, colmillos y porte refinado; Orlok representa otro modelo.</td></tr>
      <tr><th>Alimento</th><td>Sangre, vida o salud sustraída a los vivos según el relato.</td><td>La sangre suele mantener su existencia sobrenatural.</td></tr>
      <tr><th>Fuerza y forma</th><td>Atributos variables; no hay una regla común.</td><td>Drácula posee fuerza extraordinaria y la capacidad de cambiar de forma.</td></tr>
      <tr><th>Luz solar</th><td>No es una debilidad universal del folclore.</td><td>La novela de Stoker limita fuerzas durante el día. El cine consolidó la imagen de un vampiro destruido por la luz.</td></tr>
      <tr><th>Reflejo e invitación</th><td>No pueden aplicarse a todas las tradiciones.</td><td>La novela de Stoker usa la ausencia de reflejo y el permiso para entrar como motivos del relato.</td></tr>
      <tr><th>Protecciones</th><td>Rituales funerarios y objetos protectores según creencias locales.</td><td>Ajo y símbolos religiosos aparecen en varias obras góticas.</td></tr>
      </tbody></table></div><p class="vamp-credit">Comparación basada en fuentes históricas y en los textos de ficción. ${vRef(d,1,2,10,11)}</p>
      <aside class="vamp-note"><strong>Mito frente a realidad.</strong> No existe evidencia científica de que una persona muerta pueda regresar como vampiro. Los relatos históricos son testimonios de supersticiones, temores y prácticas de su época, no pruebas de una criatura sobrenatural.</aside>
    </section>
    <section id="relatos"><h3>Historias que dieron vida al mito</h3>
      <div class="vamp-story"><div><span class="vamp-kicker">Historia documentada · 1892, Rhode Island</span><h4>Mercy Brown: el miedo a la enfermedad</h4><p>En Exeter, varias personas de la familia Brown padecieron tuberculosis. Mercy Lena Brown falleció con diecinueve años. La enfermedad siguió amenazando a su familia, y la comunidad buscó una explicación en viejas creencias sobre los muertos.</p><p>Durante una exhumación, el estado del cuerpo de Mercy fue tomado por algunos como prueba de que seguía alimentándose de los vivos. Las medidas rituales que se emprendieron no curaron a su hermano. Hoy conocemos la tuberculosis como una enfermedad infecciosa; el clima frío y el tiempo transcurrido pueden influir en la conservación de un cadáver. El caso muestra hasta dónde podía llegar la desesperación de una familia. ${vRef(d,5)}</p></div>${vampFigure(d,5)}</div>
      <div class="vamp-story"><div><span class="vamp-kicker">Historia y ficción · Siglo XV / 1897</span><h4>¿Fue Vlad III el verdadero Drácula?</h4><p>Vlad III gobernó Valaquia durante el siglo XV. Se le conoce por su administración guerrera y la dureza de su gobierno. Bram Stoker encontró el nombre Dracula durante sus lecturas en Whitby, en 1890, y lo incorporó al personaje que estaba preparando.</p><p>El grado de inspiración histórica es discutido por los investigadores. Que ambos compartan nombre no significa que la novela sea una biografía ni que Vlad bebiera sangre o fuera un vampiro. El conde de Stoker combina referencias históricas, folclore y recursos del terror victoriano. ${vRef(d,6,7)}</p></div>${vampFigure(d,2)}</div>
      <div class="vamp-story"><div><span class="vamp-kicker">Relato literario · 1872</span><h4>La visitante del castillo: Carmilla</h4><p>Laura vive apartada en un castillo de Estiria. La llegada de una joven llamada Carmilla, después de un accidente de carruaje, pone fin a su aislamiento. Pronto, los sueños inquietantes, un extraño malestar y los relatos sobre otras muchachas hacen que la estancia adquiera un carácter oscuro.</p><p>Le Fanu construye el misterio a través de la amistad, la fascinación y el miedo de Laura. La obra es célebre por su ambigüedad y por situar a una mujer vampiro en el centro de la historia veinticinco años antes de Drácula. ${vRef(d,9)}</p><a href="${d.sources[8][1]}" target="_blank" rel="noopener noreferrer">Leer Carmilla en inglés ↗</a></div>${vampFigure(d,1)}</div>
    </section>
    <section id="famosos"><h3>Vampiros célebres</h3><p>Figuras que marcaron la literatura y la pantalla, no personas sobrenaturales reales.</p>
      <div class="vamp-characters">
        <div>${vampFigure(d,3)}<h4>Lord Ruthven</h4><span class="vamp-kicker">John Polidori · 1819</span><p>El noble encantador de The Vampyre que esconde su naturaleza bajo una apariencia social respetable. ${vRef(d,8)}</p></div>
        <div><h4>Sir Francis Varney</h4><span class="vamp-kicker">Novela por entregas</span><p>Una figura que combina la amenaza de un vampiro con el sufrimiento de una existencia maldita. ${vRef(d,14)}</p></div>
        <div>${vampFigure(d,1)}<h4>Carmilla</h4><span class="vamp-kicker">Sheridan Le Fanu · 1872</span><p>Una joven enigmática cuya relación con Laura encarna el temor y la atracción del relato gótico. ${vRef(d,9)}</p></div>
        <div>${vampFigure(d,4)}<h4>Conde Drácula</h4><span class="vamp-kicker">Bram Stoker · 1897</span><p>El conde transilvano, cuyas acciones se relatan mediante documentos y testimonios ficticios. El personaje se convertirá en el gran símbolo del género. ${vRef(d,10,11)}</p></div>
        <div>${vampFigure(d,6)}<h4>Conde Orlok</h4><span class="vamp-kicker">F. W. Murnau · 1922</span><p>La inquietante silueta de Max Schreck difiere del aristócrata elegante; el expresionismo alemán convirtió el vampiro en una imagen de pesadilla. ${vRef(d,11)}</p></div>
        <div><h4>Lestat de Lioncourt</h4><span class="vamp-kicker">Anne Rice · Crónicas vampíricas</span><p>Uno de los protagonistas centrales de un ciclo que explora el poder, la inmortalidad y la dificultad de convivir con una naturaleza sobrenatural. ${vRef(d,15)}</p></div>
      </div>
    </section>
    <section id="fuentes-v"><h3>Fuentes y lecturas</h3><p>Estudios de folclore, fuentes históricas y textos originales. Las obras de ficción se utilizan para explicar la evolución del mito, no como prueba de su existencia.</p><ol class="vamp-sources">${d.sources.map(([label,url])=>`<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ${icon('external')}</a></li>`).join('')}</ol><h4>Créditos de las imágenes</h4><p>Proceden de Wikimedia Commons y están guardadas en el sitio. Cada imagen de la galería lleva a su ficha de origen, autor y condición de reutilización. No se han generado imágenes para esta ficha.</p></section>
    <section class="dossier-related"><h3>Seres relacionados</h3>${[35,29,81,134].map(id=>mini(get(id))).join('')}</section>
    </div>
  </div>`;
}
