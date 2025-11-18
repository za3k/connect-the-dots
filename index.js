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

    // Draw the puzzle
    for (var i=0; i<POINTS.length; i++) {
        const distance = i - points.length
        const point = POINTS[i]

        ctx.beginPath()
        if (distance < 0) {
            ctx.arc(point.x*scale, point.y*scale, 5, 0, 2*Math.PI)
            ctx.fillStyle = "RGBA(0,0,0,0.2)" // Okay fine, we'll let you do it the right way
        } else if (distance == 0) { // Current point
            ctx.arc(point.x*scale, point.y*scale, 12, 0, 2*Math.PI)
            ctx.fillStyle = "blue"

            label = {
                x: point.x*scale + 12,
                y: point.y*scale - 12,
            }
            ctx.font = `bold 36px serif`
            ctx.fillStyle = "blue"
            ctx.fillText(`${i+1}`, label.x, label.y)
        } else if (distance < 5000) {
            ctx.arc(point.x*scale, point.y*scale, 5, 0, 2*Math.PI)
            ctx.fillStyle = "black"

            label = {
                x: point.x*scale + 4,
                y: point.y*scale - 4,
            }
            ctx.font = `24px serif`
            ctx.fillStyle = "black"
            ctx.fillText(`${i+1}`, label.x, label.y)
        } else { // Hide later numbers? Nah.
            ctx.arc(point.x*scale, point.y*scale, 5, 0, 2*Math.PI)
            ctx.fillStyle = "black"
        }
        ctx.fill()
    }

    // Draw clicked points
    for (const point of points) {
        // Draw a large circle there
        ctx.beginPath()
        ctx.arc(point.x*scale, point.y*scale, 6, 0, 2*Math.PI)
        ctx.fillStyle = "darkgreen"
        ctx.fill()
    }

    // Draw drawn lines
    if (points.length > 0) {
        ctx.beginPath()
        ctx.lineWidth = 4
        ctx.moveTo(points[0].x*scale, points[0].y*scale)
        for (const point of points.slice(1)) ctx.lineTo(point.x*scale, point.y*scale)
        ctx.stroke()
    }

}

function resize() {
    const canvas = $("canvas")[0]
    canvas.width = $("canvas").width()*2
    canvas.height = $("canvas").height()*2
    redraw()
}

// A random shuffle of [0..379]
const permutation = [229, 95, 178, 96, 377, 77, 221, 61, 270, 283, 306, 127, 158, 169, 90, 170, 209, 115, 320, 250, 10, 173, 68, 316, 134, 132, 362, 326, 273, 156, 18, 224, 97, 254, 101, 56, 211, 72, 1, 160, 166, 196, 39, 309, 336, 26, 227, 67, 212, 298, 373, 343, 75, 195, 28, 247, 107, 185, 346, 217, 204, 228, 299, 172, 117, 207, 267, 189, 162, 269, 344, 54, 199, 242, 271, 114, 322, 126, 136, 372, 318, 138, 47, 149, 347, 353, 48, 35, 27, 74, 258, 257, 197, 175, 182, 41, 85, 356, 339, 332, 105, 369, 70, 143, 222, 3, 370, 8, 268, 337, 286, 4, 261, 218, 7, 371, 9, 84, 24, 266, 164, 205, 145, 341, 29, 214, 20, 277, 123, 12, 137, 142, 219, 248, 32, 60, 103, 292, 333, 280, 246, 46, 259, 116, 328, 177, 252, 110, 225, 376, 304, 91, 120, 176, 186, 104, 274, 78, 141, 102, 375, 216, 25, 241, 374, 358, 234, 0, 365, 99, 93, 260, 232, 124, 321, 71, 13, 111, 364, 215, 367, 83, 168, 355, 64, 314, 37, 122, 317, 253, 45, 201, 244, 188, 65, 42, 133, 319, 106, 329, 121, 231, 331, 360, 59, 300, 287, 206, 159, 352, 53, 69, 192, 290, 379, 282, 325, 284, 256, 200, 311, 278, 157, 220, 63, 16, 139, 350, 14, 236, 193, 294, 23, 338, 237, 165, 291, 92, 272, 348, 239, 315, 243, 226, 285, 21, 119, 245, 233, 305, 335, 230, 198, 191, 155, 263, 81, 249, 276, 151, 62, 330, 179, 146, 112, 181, 52, 194, 183, 6, 86, 251, 76, 144, 131, 293, 363, 109, 34, 88, 208, 202, 148, 57, 113, 190, 307, 58, 308, 345, 19, 340, 223, 349, 161, 288, 15, 342, 303, 150, 279, 87, 125, 147, 368, 36, 55, 98, 135, 17, 140, 80, 301, 50, 213, 153, 310, 334, 118, 49, 40, 22, 79, 297, 238, 295, 296, 210, 313, 100, 235, 38, 174, 51, 167, 354, 44, 89, 180, 359, 366, 108, 187, 154, 324, 312, 203, 82, 262, 31, 265, 378, 30, 264, 130, 275, 129, 171, 5, 94, 255, 152, 43, 351, 302, 323, 327, 240, 2, 281, 11, 361, 128, 357, 66, 73, 184, 289, 163, 33]
function load() {
    // Scale points, keeping the aspect ratio and putting everything between 0 and 1.
    for (const point of POINTS) {
        point.x = (point.x) / 1300
        point.y = (point.y) / 1300
    }

    // The key part -- shuffle them!
    const copy = [...POINTS]
    for (var i=0;i<POINTS.length;i++) POINTS[i] = copy[permutation[i]]
}

function addPoint(point) {
    points.push(point)
    redraw()

    if (points.length >= POINTS.length) {
        finish()
    }
}

function distance(p1, p2) {
    const dx = p1.x-p2.x
    const dy = p1.y-p2.y
    return Math.sqrt(dx*dx + dy*dy)
}

function finish() {
    $("canvas").off("click mousemove")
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
