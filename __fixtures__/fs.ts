import * as fs from 'node:fs'
import { jest } from '@jest/globals'

// Re-export the real module so dependencies that read fs at load time
// (e.g. @actions/io reads fs.constants) still work; only override what tests mock.
export * from 'node:fs'

// Typed to the call shapes src uses; the full overload sets are too wide to mock.
export const promises = {
  ...fs.promises,
  stat: jest.fn<(path: fs.PathLike) => Promise<fs.Stats>>(),
  readFile:
    jest.fn<(path: fs.PathLike, encoding: BufferEncoding) => Promise<string>>()
}
