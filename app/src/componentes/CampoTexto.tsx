import { useState, type ComponentRef, type Ref } from 'react';
import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { cores, fontes } from '@/tema';

type Props = Omit<TextInputProps, 'style'> & {
  rotulo: string;
  ref?: Ref<ComponentRef<typeof TextInput>>;
};

export function CampoTexto({ rotulo, ref, onFocus, onBlur, ...props }: Props) {
  const [focado, setFocado] = useState(false);

  return (
    <View style={estilos.grupo}>
      <Text style={estilos.rotulo}>{rotulo}</Text>
      <TextInput
        {...props}
        ref={ref}
        accessibilityLabel={rotulo}
        onFocus={(evento) => {
          setFocado(true);
          onFocus?.(evento);
        }}
        onBlur={(evento) => {
          setFocado(false);
          onBlur?.(evento);
        }}
        style={[estilos.campo, focado && estilos.focado]}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  grupo: { gap: 6 },
  rotulo: { fontFamily: fontes.textoForte, fontSize: 15, color: cores.texto },
  campo: {
    height: 52,
    paddingHorizontal: 16,
    borderRadius: 14,
    backgroundColor: cores.campo,
    boxShadow: 'inset 0px 3px 5px rgba(11, 63, 140, 0.16)',
    fontFamily: fontes.textoMedio,
    fontSize: 16,
    color: cores.texto,
    outlineWidth: 0,
  },
  focado: { outlineWidth: 3, outlineColor: cores.foco, outlineStyle: 'solid', outlineOffset: 2 },
});
