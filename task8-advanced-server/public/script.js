async function getTime() {

    const res = await fetch("/api/time");

    const data = await res.json();

    document.getElementById("result").innerHTML =
        `Time: ${data.time} <br> Source: ${data.source}`;

}