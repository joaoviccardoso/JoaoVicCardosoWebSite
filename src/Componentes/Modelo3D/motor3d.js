// Um único contexto WebGL para todos os modelos; cada um é copiado para um canvas 2D.
import * as THREE from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js"
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js"

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const cache = new Map()
const ativos = new Set()
let renderer, raf = 0, usos = 0, anterior = 0

export function carregar(url) {
  if (!cache.has(url)) {
    cache.set(url, loader.loadAsync(url).catch((e) => { cache.delete(url); throw e }))
  }
  return cache.get(url)
}

function descartar(gltf) {
  gltf.scene.traverse((o) => {
    o.geometry?.dispose()
    ;[].concat(o.material || []).forEach((m) => {
      Object.values(m).forEach((v) => v?.isTexture && v.dispose())
      m.dispose()
    })
  })
}

function desenhar(item, dt = 0) {
  const { canvas, ctx, cena, camera } = item
  const dpr = Math.min(window.devicePixelRatio, 1.5)
  const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr)
  if (!w || !h) return
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w; canvas.height = h
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  if (item.animar) {
    item.tempo += dt
    item.pivo.rotation.y = Math.sin(item.tempo * 0.6) * 0.5
    item.mixer?.update(dt)
  }
  const tela = renderer.domElement
  if (tela.width < w || tela.height < h) renderer.setSize(Math.max(w, tela.width), Math.max(h, tela.height), false)
  renderer.setViewport(0, 0, w, h)
  renderer.setScissor(0, 0, w, h)
  renderer.render(cena, camera)
  ctx.clearRect(0, 0, w, h)
  ctx.drawImage(tela, 0, tela.height - h, w, h, 0, 0, w, h)
}

function quadro(agora) {
  const dt = Math.min((agora - anterior) / 1000, 0.05)
  anterior = agora
  ativos.forEach((item) => desenhar(item, dt))
  raf = ativos.size ? requestAnimationFrame(quadro) : 0
}

export function criar(canvas, url, animar) {
  usos++
  if (!renderer) {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setScissorTest(true)
  }
  const cena = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
  camera.position.z = 4
  const luz = new THREE.DirectionalLight(0xffffff, 2)
  luz.position.set(3, 4, 5)
  cena.add(new THREE.AmbientLight(0xffffff, 1.5), luz)

  const item = { canvas, ctx: canvas.getContext("2d"), cena, camera, animar, tempo: 0, pronto: false }
  let visivel = false, morto = false
  const atualizar = () => {
    ativos.delete(item)
    if (!item.pronto || !visivel) return
    desenhar(item) // modelo parado: desenha uma vez só
    if (!item.animar) return
    ativos.add(item)
    if (!raf) { anterior = performance.now(); raf = requestAnimationFrame(quadro) }
  }

  carregar(url).then((gltf) => {
    if (morto) return
    const modelo = clone(gltf.scene)
    const caixa = new THREE.Box3().setFromObject(modelo)
    const escala = 2 / Math.max(...caixa.getSize(new THREE.Vector3()).toArray())
    modelo.position.sub(caixa.getCenter(new THREE.Vector3()))
    item.pivo = new THREE.Group().add(modelo)
    item.pivo.scale.setScalar(escala)
    cena.add(item.pivo)
    if (animar && gltf.animations.length) {
      item.mixer = new THREE.AnimationMixer(modelo)
      gltf.animations.forEach((a) => item.mixer.clipAction(a).play())
    }
    item.pronto = true
    atualizar()
  }).catch((e) => console.error("Falha no modelo", url, e))

  const tamanho = new ResizeObserver(() => item.pronto && visivel && desenhar(item))
  tamanho.observe(canvas)

  return {
    visivel(v) { visivel = v; atualizar() },
    destruir() {
      morto = true
      ativos.delete(item)
      tamanho.disconnect()
      item.mixer?.stopAllAction()
      usos--
      setTimeout(() => {
        if (usos || !renderer) return
        cache.forEach((p) => p.then(descartar).catch(() => {}))
        cache.clear()
        renderer.dispose()
        renderer.forceContextLoss()
        renderer = null
      }, 1000)
    },
  }
}
