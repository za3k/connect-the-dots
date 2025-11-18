const points = []
var mousePosition = null

function getContext() {
    const canvas = $("canvas")[0]
    const ctx = canvas.getContext("2d")
    ctx.reset()
    return ctx
}

function getScale() {
    return $("canvas")[0].width
}

var mousePos = null
function redraw() {
    const scale = getScale()
    const ctx = getContext()

    // Draw the puzzle
    for (var i=0; i<POINTS.length; i++) {
        const distance = i - points.length
        const point = POINTS[i]

        label = {
            x: point.x*scale + 4,
            y: point.y*scale - 4,
        }
        ctx.beginPath()
        if (distance < 0) {

        } else if (distance == 0) { // Current point
            ctx.arc(point.x*scale, point.y*scale, 6, 0, 2*Math.PI)
            ctx.fillStyle = "blue"

            ctx.font = `14px serif`
            ctx.strokeStyle = "blue"
            ctx.strokeText(`${i+1}`, label.x, label.y)
        } else if (distance < 5000) {
            ctx.arc(point.x*scale, point.y*scale, 3, 0, 2*Math.PI)
            ctx.fillStyle = "black"

            ctx.font = `14px serif`
            ctx.strokeStyle = "black"
            ctx.strokeText(`${i+1}`, label.x, label.y)
        } else { // Hide later numbers? Nah.
            ctx.arc(point.x*scale, point.y*scale, 3, 0, 2*Math.PI)
            ctx.fillStyle = "black"
        }
        ctx.fill()
    }

    // Draw clicked points
    for (const point of points) {
        // Draw a large circle there
        ctx.beginPath()
        ctx.arc(point.x*scale, point.y*scale, 3, 0, 2*Math.PI)
        ctx.fillStyle = "darkgreen"
        ctx.fill()
    }

    // Draw drawn lines
    if (points.length > 0) {
        ctx.beginPath()
        ctx.lineWidth = 2
        ctx.moveTo(points[0].x*scale, points[0].y*scale)
        for (const point of points.slice(1)) ctx.lineTo(point.x*scale, point.y*scale)
        ctx.stroke()
    }

    // Show a preview of where the mouse is currently
    if (mousePos) {
        if (points.length > 0) {
            ctx.lineWidth = 2
            ctx.strokeStyle = "grey";
            ctx.setLineDash([5,5])
            ctx.beginPath()
            ctx.moveTo(points[points.length-1].x*scale, points[points.length-1].y*scale)
            ctx.lineTo(mousePos.x*scale, mousePos.y*scale)
            ctx.stroke()
        }
        
        ctx.setLineDash([])
        ctx.fillStyle = "darkgreen"

        ctx.beginPath()
        ctx.arc(mousePos.x*scale, mousePos.y*scale, 5, 0, 2*Math.PI)
        ctx.fill()

        ctx.beginPath()
        ctx.arc(mousePos.x*scale, mousePos.y*scale, 5, 0, 2*Math.PI)
        ctx.stroke()
    }
}

function resize() {
    const canvas = $("canvas")[0]
    canvas.width = $("canvas").width()*2
    canvas.height = $("canvas").height()*2
    redraw()
}

function load() {
    // Scale points, keeping the aspect ratio and putting everything between 0 and 1.
    for (const point of POINTS) {
        point.x = (point.x) / 1300
        point.y = (point.y) / 1300
    }
}

function addPoint(point) {
    points.push(point)
    redraw()
}

function distance(p1, p2) {
    const dx = p1.x-p2.x
    const dy = p1.y-p2.y
    return Math.sqrt(dx*dx + dy*dy)
}

function bindEvents() {
    $("canvas").on("click", (ev) => {
        const width = $("canvas").width()
        const point = {
            x: ev.offsetX / width,
            y: ev.offsetY / width,
        }
        addPoint(point)
    })

    $("canvas").on("resize", resize)

    $("canvas").on("mousemove", (ev) => {
        const width = $("canvas").width()
        mousePos = {
            x: ev.originalEvent.offsetX / width,
            y: ev.originalEvent.offsetY / width,
        }

        var closestPoint = null
        var closestDistance = 999999999
        for (const point of POINTS) {
            const d = distance(point, mousePos)
            if (d < closestDistance) {
                closestDistance = d
                closestPoint = point
            }
        }

        const snapDistance = 8 / width
        if (closestDistance < snapDistance) mousePos = closestPoint

        redraw()
    })
}

load()
resize() // includes redraw()
bindEvents()
