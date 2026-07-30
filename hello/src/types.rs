use napi::bindgen_prelude::*;
use napi_derive::napi;

#[napi]
pub struct Application;

#[napi]
impl Application {
  #[napi(constructor)]
  pub fn new() -> Self {
    Self
  }

  #[napi]
  pub fn get1(&self, path: Unknown<'static>, handlers: Vec<Unknown<'static>>) {
    println!("get1: {:?} {:?}", path.get_type(), handlers.len());
  }

  #[napi]
  pub fn get2(&self, path: Unknown<'static>, handlers: Vec<Unknown<'static>>) {
    let _ = path;
    println!("get2 {:?}", handlers.len());
  }

  #[napi]
  pub fn get3(&self, path: Unknown<'static>, app: &Application) {
    let _ = path;
    let _ = app;
    println!("get3");
  }

  #[napi]
  pub fn get4(&self, path: Unknown<'static>, handlers: Vec<Unknown<'static>>) {
    println!("get4: {:?} {:?}", path.get_type(), handlers.len());
  }

  #[napi]
  pub fn get5(&self, path: Unknown<'static>, handlers: Vec<Unknown<'static>>) {
    let _ = path;
    println!("get5 {:?}", handlers.len());
  }
}
