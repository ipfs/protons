import { expect } from 'aegir/chai'
import { read, write, length } from '../src/utils/utf8.ts'

describe('utf8', () => {
  it('should not leak trailing surrogate across 8192-char chunk boundary', () => {
    const input = 'a'.repeat(8191) + '😀' + 'b'.repeat(8192) + 'Z'
    const buf = new Uint8Array(length(input))
    const written = write(input, buf, 0)
    expect(read(buf, 0, written)).to.equal(input)
  })
})
