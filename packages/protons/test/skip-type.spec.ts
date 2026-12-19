import { expect } from 'aegir/chai'
import all from 'it-all'
import { MaxDepthError } from 'protons-runtime'
import { Basic } from './fixtures/basic.ts'

// field 15 is not in `Basic`, so the decoder skips it as an unknown field
const START_GROUP = (15 << 3) | 3
const END_GROUP = (15 << 3) | 4

/**
 * An unknown group nested `depth` deep, followed by `num: 5`
 */
function nestedGroups (depth: number): Uint8Array {
  return Uint8Array.from([
    ...new Array(depth).fill(START_GROUP),
    ...new Array(depth).fill(END_GROUP),
    0x10, 0x05
  ])
}

describe('skipType', () => {
  it('should skip nested unknown groups', () => {
    expect(Basic.decode(nestedGroups(100))).to.deep.equal({ num: 5 })
  })

  it('should throw when unknown groups are nested too deep', () => {
    expect(() => Basic.decode(nestedGroups(101))).to.throw(MaxDepthError)
      .with.property('code', 'ERR_MAX_DEPTH')
  })

  it('should throw instead of overflowing the stack', () => {
    const buf = new Uint8Array(100_000).fill(START_GROUP)

    expect(() => Basic.decode(buf)).to.throw()
      .with.property('name', 'MaxDepthError')
  })

  it('should throw when streaming unknown groups nested too deep', () => {
    expect(() => all(Basic.stream(nestedGroups(101)))).to.throw()
      .with.property('name', 'MaxDepthError')
  })
})
