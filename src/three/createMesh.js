import * as THREE from 'three'
import scene from './scene'
import createCity from './mesh/createCity'

export default function createMesh(progressBar) {
  createCity(progressBar)
}