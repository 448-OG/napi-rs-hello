use napi::bindgen_prelude::*;
use napi_derive::napi;

#[napi]
#[derive(Default)]
pub struct Application;

#[napi]
impl Application {
  #[napi(constructor)]
  pub fn new() -> Self {
    Self
  }

  #[napi]
  pub fn with_application(&self, path: Unknown<'static>, app: &Application) {
    println!("mounted application");
  }

  #[napi]
  pub fn with_function_handlers(&self, path: Unknown<'static>, handlers: Vec<Function<'static>>) {
    println!(
      "with_function_handlers: {:?} {:?}",
      path.get_type(),
      handlers.len()
    );
  }

  #[napi]
  pub fn with_unknown_handlers(&self, path: Unknown<'static>, handlers: Vec<Unknown<'static>>) {
    println!(
      "with_unknown_handlers: {:?} {:?}",
      path.get_type(),
      handlers.len()
    );
  }
}
