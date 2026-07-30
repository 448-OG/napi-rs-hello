// #![deny(clippy::all)]

mod types;
pub use types::*;

use napi_derive::napi;

#[napi]
pub fn plus_100(input: u32) -> u32 {
  input + 100
}

#[napi]
pub fn multiply(left: u16, right: u16) -> u16 {
  left * right
}
