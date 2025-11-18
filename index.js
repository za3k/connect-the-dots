const points = []
var mousePosition = null

function getContext() {
    const canvas = $("canvas")[0]
    const ctx = canvas.getContext("2d")
    ctx.reset()
    ctx.translate(canvas.width * 0.05, canvas.height * 0.05)
    ctx.scale(0.9 * canvas.width, 0.9 * canvas.width)
    return ctx
}

var a = 0
function redraw() {
    const px = 1 / $("canvas")[0].width
    const ctx = getContext()

    // Draw clicked points
    for (const point of points) {
        // Draw a large circle there
        ctx.beginPath()
        ctx.arc(point.x, point.y, 3 * px, 0, 2*Math.PI)
        ctx.fillStyle = "red"
        ctx.fill()
    }

    // Draw the puzzle
    for (var i=0; i<POINTS.length; i++) {
        const point = POINTS[i]

        ctx.beginPath()
        ctx.arc(point.x, point.y, 3 * px, 0, 2*Math.PI)
        ctx.fillStyle = "black"
        ctx.fill()

        // Add a numerical label

    }


    // Draw drawn lines
    if (points.length > 0) {
        ctx.beginPath()
        ctx.lineWidth = 1 * px
        ctx.moveTo(points[0].x, points[0].y)
        for (const point of points.slice(1)) ctx.lineTo(point.x, point.y)
        ctx.stroke()
    }
}

function resize() {
    const canvas = $("canvas")[0]
    canvas.width = $("canvas").width()
    canvas.height = $("canvas").height()
    redraw()
}

function load() {
    // Scale points, keeping the aspect ratio and putting everything between 0 and 1.
    for (const point of POINTS) {
        point.x = (point.x - 48) / 1148
        point.y = (point.y - 70) / 1148
    }
}

function addPoint(point) {
    points.push(point)
    redraw()
}

function bindEvents() {
    $("canvas").on("click", (ev) => {
        const canvas = $("canvas")[0]
        const point = {
            x: (ev.offsetX - (canvas.width *0.05)) / canvas.width / 0.9, // Compensate for scaling + translation
            y: (ev.offsetY - (canvas.height*0.05)) / canvas.width / 0.9,
        }
        addPoint(point)
    })

    $("canvas").on("resize", resize)
}

load()
resize() // includes redraw()
bindEvents()
