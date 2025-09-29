import React from 'react';

interface FoodIconProps {
  className?: string;
  size?: number;
}

export function FoodIcon({ className = "", size = 80 }: FoodIconProps) {
  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Fundo circular escuro */}
        <circle
          cx="40"
          cy="40"
          r="40"
          fill="#1A1A1A"
          stroke="#333"
          strokeWidth="1"
        />
        
        {/* Ícone de alimentação - prato com utensílios centralizado */}
        <g transform="translate(40, 40)">
          {/* Prato central */}
          <circle
            cx="0"
            cy="0"
            r="10"
            fill="none"
            stroke="#FF6B35"
            strokeWidth="2"
            strokeLinecap="round"
          />
          
          {/* Garfo à esquerda */}
          <g transform="translate(-18, -6)">
            <line x1="0" y1="0" x2="0" y2="5" stroke="#FF6B35" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="-1.5" y1="0" x2="-1.5" y2="3" stroke="#FF6B35" strokeWidth="1" strokeLinecap="round"/>
            <line x1="1.5" y1="0" x2="1.5" y2="3" stroke="#FF6B35" strokeWidth="1" strokeLinecap="round"/>
            <line x1="0" y1="5" x2="0" y2="12" stroke="#FF6B35" strokeWidth="1.5" strokeLinecap="round"/>
          </g>
          
          {/* Faca à direita */}
          <g transform="translate(18, -6)">
            <line x1="0" y1="0" x2="0" y2="12" stroke="#FF6B35" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M-0.8 0 L0.8 0 L0.5 3 L-0.5 3 Z" fill="#FF6B35"/>
          </g>
          
          {/* Comida no prato (pontos decorativos centralizados) */}
          <circle cx="-3" cy="-2" r="0.8" fill="#FF6B35"/>
          <circle cx="3" cy="0" r="0.8" fill="#FF6B35"/>
          <circle cx="0" cy="3" r="0.8" fill="#FF6B35"/>
        </g>
      </svg>
    </div>
  );
}