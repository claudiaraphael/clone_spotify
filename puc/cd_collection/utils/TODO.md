# Music Streamer aka Clone do Spotify

# Music Streamer
Similar to Spotify, this piece of software is lightwaeight and can handle a lot of music. The UI/UX is inspired by Spotify and the interface will have the Liquid Glass design by Apple. This is a major refactor in a previous project that was an artportfolio manager.

I've made a refactoring plan to go about it as oriented to detail as possible. First I will start substituting and editing entities, and their relations in my data model. I've built the backend of the appication with FastAPI and thr frontend uses React. 

Secondly, I will turn my attention to the queeries made to the data basesand their connection to the API Endpoints. These will also be edited to reflect the new entities and their new relations. Then, before I am done with the full nbackend work, I will focus on conteinerizing the application.

Lastly I will use this repo as a reference for my UX and the Apple Liquid Glass reference to build the User Interface. To do this I will take the code in the repo and translate it to vanilla JavaScript and CSS, moving away from TypeScript and Tailwind for the moment. This technologies will be applied in my future projects here on Linkedin.



## Modelo de Dados:
	**obras -> músicas**
	**series -> albuns e EPs**
	**colecionadores -> albuns e EPs**
	**galerias -> eventos eventos**
	**artistas -> artistas discografia**

	![modelo de dados nexox](image.png)
## Banco de Dados
	- renomear entidades para o novo projeto
	- rever queries pro banco de dados
	- renomear funções
	- rodar...
	- abrir sqlite3 -> ver modelos de dados (tabelas)
	- add mongoDB
	- testar -> pylance
	- editar modelo de dados no miro (copiar modelo de dados que esta na conta do miro e deletar o que esta na conta)

## API Endpoints
	- decoradores e funções CRUD para transferencia de dados pras respectivas rotas do frontend
	- Rotas:
		- música no player -> 
			 - frontend
				<button id="hips dont lie.mp3" onClick="play">
					Hips don't Lie
				</button>`
			 - backend
				 - play = document.getElementById("hips dont lie")
				- criar uma função que pege a música do banco de dados. pode ser com python ou com javascript. Mais fácil usar queries do python que estarão refatorados
					 `def song(previous, play, next) {
							 #play.querie...
						}
## Docker
	- containerize the application according to best practices
	- tutorialzera
## UI/UX
	- igual ao spotify mas liquid glass -> tipo o msn so que mais opaco,
	- pode mudar o tema,
	- tem modo noturno,
	- fundo windows 10 (contrastes de verde e azul petroleo, cerúleo)
## HTML
	- pegar o modelo do spotify em typescript tailwind mesmo e pedir pro chat passar pra react com javascript e CSS
## CSS
	- o mesmo que o repo do tailwind so que em css. mudar no chat
## JavaScript
	- o mesmo que o repo do typescript so que em Javascript e React. mudar no chat
## React
	- Rotas -> react router DOM
	- State Management -> *import {useState}*
	- React Hooks
	- layout
	- componentes
## Rotas e API Endpoints
	- sincronizar cada rota com o respectivo endpoint da API que leva os dados da base de dados pro frontend
	 - usar o {useState} do React aqui
