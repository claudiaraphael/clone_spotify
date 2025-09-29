import {useEffect, useState, useRef} from 'react';

export default function App() {
    const [count, setCount] = useState(0);
    const ref = useRef(initialValue);

    useEffect(
        () => {
            ref.current = count;
        }, [count]
    )
    return (
        <main>
            <h1>Count: {count}</h1>
            <h2>Previous Count: {ref.current}</h2>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </main>
    )
}

const player = () => {
    const [song, setSong] = useState(); //useState tem a song id
    const prevScongRef = useRef();
    useEffect(() => {
        prevSongRef.current = score;
    }, [score]);
    return console.log(score, prevScoreRef.current);

}

const nextSong = () => {
    const [player, setPlayer] = useState(0); // fazer uma querie pro banco de dados pegar a proxima musica o useState guarda o id da musica
    useEffect(() => {
        prevPlayerRef.current = player;
    }, [player]);
    return console.log(player, prevPlayerRef.current);

}

const previousSong = () => {
    const [player, setPlayer] = useState(0);
    const prevSongRef = useRef(0);
    useEffect(() => {
        prevSongRef.current = player;
    }, [player]);
    return console.log(player, prevPlayerRef.current);

}
